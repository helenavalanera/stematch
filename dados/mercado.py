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


def compare_pay(table, replicas):
    """Faixa salarial de mulheres e homens, e quanto a mediana delas fica abaixo da deles, em %."""
    has_income = table['income'].notna().to_numpy()
    table, replicas = table[has_income], replicas[has_income]
    woman = table['woman'].to_numpy()
    if min(woman.sum(), (~woman).sum()) < MIN_INTERVIEWS:
        return None

    values = table['income'].to_numpy()

    def gap(weights):
        women, men = (quantile(values[group], weights[group], 0.5) for group in (woman, ~woman))
        return 100 * (1 - women / men)

    estimate = gap(table['weight'].to_numpy())
    error = margin(estimate, [gap(replicas[:, index]) for index in range(REPLICAS)])
    return {
        'women': pay_range(table[woman]),
        'men': pay_range(table[~woman]),
        'gap': round(estimate),
        # Falso quando a diferença pode ser só efeito da amostra.
        'isClear': abs(estimate) > error,
    }


def growth(now, now_replicas, before, before_replicas):
    """Variação do número de pessoas trabalhando em um ano, em %, e a margem de erro."""
    change = 100 * (now['weight'].sum() / before['weight'].sum() - 1)
    replicated = 100 * (now_replicas.sum(axis=0) / before_replicas.sum(axis=0) - 1)
    error = margin(change, replicated)
    return {'growth': round(change, 1), 'growthMargin': round(error, 1)}


def summarize(table, replicas):
    higher = table['higher'].to_numpy()
    return {
        'workers': int(round(table['weight'].sum(), -2)),
        'womenShare': round(100 * table['weight'][table['woman']].sum() / table['weight'].sum()),
        'higherPay': compare_pay(table[higher], replicas[higher]),
    }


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
            **summarize(now[mine], now_replicas[mine]),
            # De cada mil pessoas trabalhando no estado, quantas estão em STEM.
            'density': round(1000 * now['weight'][mine].sum() / employed[uf]),
            'shape': shapes[uf],
        }

    areas = {}
    for area in dict.fromkeys(AREAS.values()):
        mine, past = (now['area'] == area).to_numpy(), (before['area'] == area).to_numpy()
        areas[area] = {**summarize(now[mine], now_replicas[mine]), **growth(now[mine], now_replicas[mine], before[past], before_replicas[past])}

    technical = ~now['higher'].to_numpy()
    brazil = {
        **summarize(now, now_replicas),
        **growth(now, now_replicas, before, before_replicas),
        'technicalPay': compare_pay(now[technical], now_replicas[technical]),
        'density': round(1000 * now['weight'].sum() / employed.sum()),
    }
    target = Path(__file__).parent.parent / 'src/data/market.json'
    target.write_text(json.dumps({'brazil': brazil, 'areas': areas, 'states': states}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{target}: {len(now)} entrevistas recentes, {len(before)} anteriores')


if __name__ == '__main__':
    main()
