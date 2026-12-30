"""Mercado de trabalho em STEM por estado e por sexo.

Fonte: microdados da PNAD Contínua trimestral, do IBGE.
Como rodar e de onde baixar os arquivos: veja dados/LEIA-ME.md.

    python mercado.py PASTA_COM_OS_ARQUIVOS

O resultado vai para src/data/market.json, que o site lê.
"""
import json
import math
import sys
import urllib.request
import zipfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

# Os quatro trimestres mais recentes, e os quatro anteriores para medir o crescimento.
NOW = [(2025, 4), (2026, 1), (2026, 2), (2026, 3)]
BEFORE = [(2024, 4), (2025, 1), (2025, 2), (2025, 3)]

# Grupos de ocupação do IBGE (COD) que contamos como STEM. O código mais longo vale primeiro.
# 21 e 25 pedem nível superior; 31 e 35 são de nível técnico. Saúde e ensino não entram.
AREAS = {
    '25': 'ada', '35': 'ada',
    '213': 'bertha', '314': 'bertha',
    '211': 'katherine', '212': 'katherine',
    '21': 'enedina', '31': 'enedina',
}

# Com poucas entrevistas, a estimativa engana. Abaixo disso, o site diz que não há dados.
MIN_INTERVIEWS = 100
REPLICAS = 200  # pesos do IBGE para calcular a margem de erro

UF = {
    11: 'RO', 12: 'AC', 13: 'AM', 14: 'RR', 15: 'PA', 16: 'AP', 17: 'TO', 21: 'MA', 22: 'PI',
    23: 'CE', 24: 'RN', 25: 'PB', 26: 'PE', 27: 'AL', 28: 'SE', 29: 'BA', 31: 'MG', 32: 'ES',
    33: 'RJ', 35: 'SP', 41: 'PR', 42: 'SC', 43: 'RS', 50: 'MS', 51: 'MT', 52: 'GO', 53: 'DF',
}


def area_of(occupation: str):
    return AREAS.get(occupation[:3]) or AREAS.get(occupation[:2])


def is_higher(occupation: str):
    """Na classificação do IBGE, os grupos 21 e 25 são os cargos que costumam pedir faculdade."""
    return occupation[0] == '2'


def read_quarter(args):
    """Lê um trimestre e devolve as pessoas ocupadas em STEM e o total de ocupados por estado."""
    folder, year, quarter = args
    people, replicas, employed = [], [], {}
    with zipfile.ZipFile(folder / f'PNADC_0{quarter}{year}.zip') as archive:
        with archive.open(archive.namelist()[0]) as lines:
            for line in lines:
                if line[409:410] != b'1':  # VD4002: só pessoas ocupadas
                    continue
                uf, weight = UF[int(line[5:7])], float(line[49:64])
                employed[uf] = employed.get(uf, 0) + weight
                occupation = line[151:155].decode()
                area = area_of(occupation)
                if area:
                    income = line[426:434].strip()  # VD4016: rendimento habitual do trabalho principal
                    people.append((year, quarter, uf, area, is_higher(occupation), line[94:95] == b'2', weight, float(income) if income else np.nan))
                    replicas.append(line[478:478 + 15 * REPLICAS])
    table = pd.DataFrame(people, columns=['year', 'quarter', 'uf', 'area', 'higher', 'woman', 'weight', 'income'])
    weights = np.array(replicas).view('S15').reshape(-1, REPLICAS).astype('float32')
    return table, weights, pd.Series(employed)


def read_period(folder, quarters):
    with ProcessPoolExecutor(2) as pool:
        parts = list(pool.map(read_quarter, [(folder, *quarter) for quarter in quarters]))
    table = pd.concat([part[0] for part in parts], ignore_index=True)
    # A média de quatro trimestres: cada um vale um quarto.
    table['weight'] /= 4
    return table, np.vstack([part[1] for part in parts]) / 4, sum(part[2] for part in parts) / 4


def to_current_prices(table, folder):
    """Traz os salários de todos os trimestres para os preços do mais recente."""
    rates = pd.read_excel(next(folder.glob('deflator_*.xls')))
    quarter_months = {'01-02-03': 1, '04-05-06': 2, '07-08-09': 3, '10-11-12': 4}
    rates['quarter'] = rates['trim'].map(quarter_months)
    rates = rates.dropna(subset=['quarter'])
    lookup = {(int(r.Ano), int(r.quarter), UF[int(r.UF)]): r.Habitual for r in rates.itertuples()}
    table['income'] *= [lookup[key] for key in zip(table['year'], table['quarter'], table['uf'])]


def quantile(values, weights, share):
    order = np.argsort(values)
    cumulative = np.cumsum(weights[order])
    return float(values[order][np.searchsorted(cumulative, share * cumulative[-1])])


def pay_range(table):
    """Um quarto ganha até `low`, metade ganha até `middle` e três quartos ganham até `high`."""
    values, weights = table['income'].to_numpy(), table['weight'].to_numpy()
    low, middle, high = (int(round(quantile(values, weights, share), -1)) for share in (0.25, 0.5, 0.75))
    return {'low': low, 'middle': middle, 'high': high}


def margin(estimate, replicated):
    """Margem de erro de 95%, com os pesos replicados do IBGE."""
    return 1.96 * math.sqrt(np.mean((np.asarray(replicated) - estimate) ** 2))


def women_growth(now, now_replicas, before, before_replicas):
    """Variação do número de mulheres trabalhando em um ano, em %, e a margem de erro."""
    now, now_replicas = now[now['woman']], now_replicas[now['woman'].to_numpy()]
    before, before_replicas = before[before['woman']], before_replicas[before['woman'].to_numpy()]
    change = 100 * (now['weight'].sum() / before['weight'].sum() - 1)
    replicated = 100 * (now_replicas.sum(axis=0) / before_replicas.sum(axis=0) - 1)
    error = margin(change, replicated)
    return {'growth': round(change, 1), 'growthMargin': round(error, 1)}


def pay_of(table):
    """Faixa salarial do grupo, ou nada quando houve poucas entrevistas."""
    table = table[table['income'].notna()]
    return pay_range(table) if len(table) >= MIN_INTERVIEWS else None


def pay_gap(table, replicas):
    """Quanto a mediana delas fica abaixo da deles, em %, e a margem de erro. Só cargos de nível superior."""
    keep = (table['higher'] & table['income'].notna()).to_numpy()
    table, replicas = table[keep], replicas[keep]
    is_woman = table['woman'].to_numpy()
    if min(is_woman.sum(), (~is_woman).sum()) < MIN_INTERVIEWS:
        return None
    income = table['income'].to_numpy()

    def gap(weights):
        women, men = (quantile(income[group], weights[group], 0.5) for group in (is_woman, ~is_woman))
        return 100 * (1 - women / men)

    estimate = gap(table['weight'].to_numpy())
    error = margin(estimate, [gap(replicas[:, index]) for index in range(REPLICAS)])
    return {'percent': round(estimate), 'margin': round(error)}


def summarize(table):
    women = table[table['woman']]
    return {
        'women': int(round(women['weight'].sum(), -2)),
        'womenShare': round(100 * women['weight'].sum() / table['weight'].sum()),
        # Só cargos de nível superior: misturar com os técnicos engana na comparação entre estados.
        'womenPay': pay_of(women[women['higher']]),
    }


def main_area(table):
    """A área com mais gente entre quem está em STEM, e quanto ela pesa, em %. Ajuda a explicar cada mercado."""
    if len(table) < MIN_INTERVIEWS:
        return None
    share = table.groupby('area')['weight'].sum() / table['weight'].sum()
    return {'id': share.idxmax(), 'share': round(100 * share.max())}


def state_shapes():
    """Contorno dos estados (malha do IBGE) como caminhos de SVG."""
    url = ('https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR'
           '?formato=application/vnd.geo%2Bjson&intrarregiao=UF&qualidade=minima')
    with urllib.request.urlopen(url) as response:
        features = json.load(response)['features']

    def project(point):
        # Escala simples: 1 grau = 20 unidades, com a longitude corrigida para a latitude do Brasil.
        return round((point[0] + 74.1) * 20 * math.cos(math.radians(14))), round((5.4 - point[1]) * 20)

    shapes = {}
    for feature in features:
        geometry = feature['geometry']
        polygons = geometry['coordinates'] if geometry['type'] == 'MultiPolygon' else [geometry['coordinates']]
        # Fica o contorno principal: ilhas pequenas e distantes não cabem na escala do mapa.
        ring = max((polygon[0] for polygon in polygons), key=len)
        points = [project(point) for point in ring]
        shapes[UF[int(feature['properties']['codarea'])]] = 'M' + 'L'.join(f'{x} {y}' for x, y in dict.fromkeys(points)) + 'Z'
    return shapes


def main():
    folder = Path(sys.argv[1])
    now, now_replicas, employed = read_period(folder, NOW)
    before, before_replicas, _ = read_period(folder, BEFORE)
    to_current_prices(now, folder)

    shapes = state_shapes()
    states = {}
    for uf in UF.values():
        mine = (now['uf'] == uf).to_numpy()
        states[uf] = {
            **summarize(now[mine]),
            'menPay': pay_of(now[mine & ~now['woman'].to_numpy() & now['higher'].to_numpy()]),
            'gap': pay_gap(now[mine], now_replicas[mine]),
            'mainArea': main_area(now[mine]),
            # De cada mil pessoas trabalhando no estado, quantas estão em STEM.
            'density': round(1000 * now['weight'][mine].sum() / employed[uf]),
            'shape': shapes[uf],
        }

    areas = {}
    for area in dict.fromkeys(AREAS.values()):
        mine, past = (now['area'] == area).to_numpy(), (before['area'] == area).to_numpy()
        areas[area] = {**summarize(now[mine]), **women_growth(now[mine], now_replicas[mine], before[past], before_replicas[past])}

    brazil = {
        **summarize(now),
        **women_growth(now, now_replicas, before, before_replicas),
        'womenTechnicalPay': pay_of(now[now['woman'] & ~now['higher']]),
        'menPay': pay_of(now[~now['woman'] & now['higher']]),
    }
    target = Path(__file__).parent.parent / 'src/data/market.json'
    target.write_text(json.dumps({'brazil': brazil, 'areas': areas, 'states': states}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{target}: {len(now)} entrevistas recentes, {len(before)} anteriores')


if __name__ == '__main__':
    main()
