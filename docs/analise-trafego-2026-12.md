# Tráfego do site — 30 dias até 21/12/2026

Fonte: Cloudflare Web Analytics, painel da conta. Números arredondados
pelo próprio painel, então a ordem entre páginas empatadas não é
significativa.

## O quadro geral

- **6,19 mil visualizações** no site inteiro
- **4,97 mil visitas**
- Média de ~206 visualizações por dia

## As 15 páginas mais vistas

| # | Página | Views |
|---|---|---|
| 1 | `/` | 3.190 |
| 2 | `/edificios` | 300 |
| 3 | `/quem-somos` | 230 |
| 4 | `/locacao` | 230 |
| 5 | `/edificios/turim` | 150 |
| 6 | `/edificios/trentino` | 140 |
| 7 | `/edificios/trieste` | 130 |
| 8 | `/blog/energia-solar-predio-residencial-sao-carlos` | 90 |
| 9 | `/edificios/trivoli` | 90 |
| 10 | `/blog/itbi-sao-carlos` | 90 |
| 11 | `/blog/melhores-bairros-sao-carlos` | 90 |
| 12 | `/edificios/treviso` | 90 |
| 13 | `/edificios/ana-terra` | 80 |
| 14 | `/edificios/trento` | 80 |
| 15 | `/blog` | 80 |

`/edificios/ferretto` empata com 80 e fica em 16º.

## O que os números dizem

### A home concentra metade de tudo
3,19 mil de 6,19 mil. Qualquer coisa que a home não mostre,
praticamente não é vista. Era o caso do blog: **a home não tinha um
único link para nenhum texto** até 21/12/2026, quando a seção
"Antes de comprar, vale ler" foi acrescentada.

### O blog rende pouco perto do esforço
São 39 textos publicados desde 30/09. O melhor deles fez 90
visualizações em 30 dias. Somados, os textos no top 15 dão 270 — menos
que a página `/edificios` sozinha.

Os três que aparecem não são os mais recentes: são de assuntos de
busca ampla (energia solar, ITBI, melhores bairros). Os textos de
dezembro não aparecem na lista. Isso sugere que o tráfego do blog vem
de busca orgânica que leva semanas a maturar, não de quem já está no
site.

### Metade do tráfego pode não ser gente
Estados Unidos lidera com 2,55 mil visualizações, contra 800 do
Brasil. Para uma construtora que só atua em São Carlos, isso não se
explica por interesse real. É quase certo que boa parte é robô —
rastreador de IA, varredura automática, monitoramento.

Consequência prática: **o número real de clientes olhando o site é bem
menor que 6,19 mil.** Ao comparar meses, compare o tráfego do Brasil,
não o total.

A Cloudflare tem o painel *AI Crawl Control* na barra lateral da
conta, que mostra e permite barrar rastreadores de IA. Vale olhar
antes de tirar conclusão de qualquer variação de tráfego.

## O que foi feito a partir disso

- Seção de blog na home, com os três textos mais recentes
  (`#blog-home` em `index.html`, alimentada por
  `assets/js/blog-recentes.js`, que o gerador escreve).
- Correção de peso da home: um PNG de 7 MB no carrossel foi trocado
  por WebP de 312 KB. A home no desktop caiu de 9,7 MB para 3,1 MB.

## O que ainda não foi feito

- Barrar rastreadores de IA, se for essa a decisão.
- 301 do domínio sem `www` para o com `www`.
- Links entre textos do blog. Hoje cada texto é uma ilha: só a página
  do post sugere outros dois, no rodapé.
