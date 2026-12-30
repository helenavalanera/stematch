# Como refazer os números do mercado

`mercado.py` calcula, por estado e por área, quantas mulheres trabalham em STEM, quanto ganham e quanto isso fica abaixo do salário deles. O resultado é `src/data/market.json`, que a página `/perspectivas/` lê.

## Passo a passo

1. Baixe os oito trimestres de [microdados da PNAD Contínua](https://ftp.ibge.gov.br/Trabalho_e_Rendimento/Pesquisa_Nacional_por_Amostra_de_Domicilios_continua/Trimestral/Microdados/), do 4º de 2024 ao 3º de 2026 (cerca de 1,8 GB). Guarde todos na mesma pasta, com nomes como `PNADC_042024.zip`, sem a data que o IBGE às vezes acrescenta no fim.
2. Na pasta `Documentacao`, baixe `Deflatores.zip` e extraia o arquivo `deflator_….xls` para a mesma pasta.
3. Rode:

```bash
pip install -r dados/requirements.txt
python dados/mercado.py PASTA_COM_OS_ARQUIVOS
```

## O que contamos

- **STEM:** grupos 21, 25, 31 e 35 da Classificação de Ocupações para Pesquisas Domiciliares (COD): ciências, engenharia, arquitetura, design e tecnologia da informação, nos níveis superior e técnico. Saúde e ensino ficam de fora.
- **Densidade:** de cada mil pessoas ocupadas, quantas estão em STEM.
- **Salário:** rendimento bruto habitual do trabalho principal, a preços do 3º trimestre de 2026. Mostramos o primeiro quartil, a mediana e o terceiro quartil.
- **Diferença salarial:** quanto a mediana delas fica abaixo da mediana deles, em %, só em cargos de nível superior e com pelo menos 100 entrevistas de cada lado.
- **O que puxa cada mercado:** a área com mais gente entre quem está em STEM no estado.
- **Período:** média de quatro trimestres. O crescimento compara com os quatro anteriores.

## Limites

- O salário junta funções, jornadas e tempos de carreira diferentes. Por isso, a distância entre mulheres e homens mostra o tamanho do problema, não a causa. A margem de erro por estado é larga: estados próximos podem trocar de posição.
- Só há salário com pelo menos 100 entrevistas com mulheres. A mesma pessoa pode ser entrevistada em mais de um trimestre.
- A margem de erro de 95% usa os 200 pesos replicados do IBGE.

## Conferência

Com a mesma leitura dos arquivos, o total de pessoas ocupadas no 3º trimestre de 2026 (58.671 mil homens e 44.968 mil mulheres) e o rendimento médio habitual do trabalho principal (R$ 4.038 e R$ 3.197) são iguais aos publicados pelo IBGE nas tabelas [4093](https://sidra.ibge.gov.br/tabela/4093) e [5436](https://sidra.ibge.gov.br/tabela/5436).

# Ordem do dicionário

`termos.py` conta as visitas ao artigo de cada palavra na Wikipédia em português e grava `src/data/termViews.json`. É o nosso indicador público de procura: não é o número de buscas no Google.

1. Baixe o arquivo mensal de visitas feitas por pessoas, como [`pageviews-202611-user.bz2`](https://dumps.wikimedia.org/other/pageview_complete/monthly/2026/2026-11/) (3,9 GB).
2. Rode:

```bash
python dados/termos.py pageviews-202611-user.bz2
```

Para incluir uma palavra, escreva a explicação em `src/data/terms.ts` e o nome do artigo em `dados/termos.py`.
