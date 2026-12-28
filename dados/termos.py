"""Ordena o dicionário pela procura: visitas ao artigo de cada palavra na Wikipédia em português.

Como rodar e de onde baixar o arquivo: veja dados/LEIA-ME.md.

    python termos.py pageviews-202611-user.bz2

O resultado vai para src/data/termViews.json, que o site lê.
"""
import bz2
import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).parent.parent / 'src/data'

# Só as palavras em que o nome do artigo é diferente do nosso.
ARTICLES = {
    'API': 'Interface_de_programação_de_aplicações',
    'Back-end': 'Front-end_e_back-end',
    'Front-end': 'Front-end_e_back-end',
    'Inteligência artificial (IA)': 'Inteligência_artificial',
    'Nuvem': 'Computação_em_nuvem',
    'UX': 'Experiência_do_usuário',
    'Amostra': 'Amostra_(estatística)',
    'Mediana': 'Mediana_(estatística)',
    'DNA': 'Ácido_desoxirribonucleico',
    'Sistema operacional': 'Sistema_operativo',
    'Função': 'Função_(matemática)',
    'Matriz': 'Matriz_(matemática)',
    'GPS': 'Sistema_de_posicionamento_global',
    'Drone': 'Veículo_aéreo_não_tripulado',
    'pH': 'PH',
}


def main():
    names = re.findall(r"^  \{ name: '([^']+)'", (DATA / 'terms.ts').read_text(encoding='utf-8'), re.M)
    views = dict.fromkeys(names, 0)
    names_of = {}
    for name in names:
        names_of.setdefault(ARTICLES.get(name, name.replace(' ', '_')), []).append(name)

    # Cada linha: projeto, artigo, código, aparelho, visitas no mês, visitas por dia.
    with bz2.open(sys.argv[1], 'rt', encoding='utf-8', errors='replace') as lines:
        for line in lines:
            if not line.startswith('pt.wikipedia '):
                continue
            columns = line.split(' ')
            for name in names_of.get(columns[1], []):
                views[name] += int(columns[4])

    missing = [name for name, total in views.items() if total == 0]
    if missing:
        sys.exit(f'Sem visitas; confira o nome do artigo: {missing}')
    (DATA / 'termViews.json').write_text(json.dumps(views, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(views)} palavras')


if __name__ == '__main__':
    main()
