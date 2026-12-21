# Como o site funciona

Site estático: HTML, CSS e JavaScript puro, sem framework e sem build
local. O "build" existe só na hospedagem, e é um script Node de um
arquivo só.

## Onde fica o conteúdo

**Nenhum texto de negócio mora no HTML.** O HTML tem só estrutura, e os
textos entram por JavaScript.

| Arquivo | O que guarda |
|---|---|
| `assets/js/dados.js` | **Quase tudo.** Dados da empresa, textos de todas as seções, edifícios, unidades de locação, linha do tempo, depoimentos |
| `assets/js/blog.js` | Os posts do blog, um objeto por texto |
| `assets/js/galerias.js` | As fotos de cada edifício, na ordem em que aparecem |
| `assets/js/site.js` | Comportamento: carrossel, abas, barra de obra, menu, formulário |
| `assets/css/style.css` | Todo o visual |

Dentro do HTML, `data-t="hero.titulo"` recebe `TEXTOS.hero.titulo` de
`dados.js`; `data-zap="vendas"` vira um link de WhatsApp com a mensagem
pronta de `MENSAGENS.vendas`.

**Para mudar um texto do site, mexa em `dados.js`, não no HTML.**

## As duas regras que quebram o site se forem ignoradas

Nenhuma das duas dá erro ao rodar local. As duas aparecem só em
produção, e já aconteceram.

### 1. Mexeu em CSS ou JS? Suba a versão.

Os HTML pedem os arquivos com `?v=AAAAMMDD-N` (hoje está em
`?v=20261113-1`). Quem já visitou o site continua recebendo a versão
guardada no navegador até esse número mudar — a alteração simplesmente
não aparece, e parece que o deploy falhou.

```bash
node ferramentas/versao.js
```

Isso sobe o número em todos os HTML de uma vez. **Rode sempre que
alterar `style.css` ou qualquer `.js`.**

### 2. Mexeu em `dados.js` ou `blog.js`? Regere as páginas.

O conteúdo montado por JavaScript funciona para quem navega, mas deixa
toda página de edifício com o mesmo título e a mesma descrição para o
Google. O script abaixo lê `dados.js` e `blog.js` e escreve uma página
estática por edifício e uma por post, cada uma com título, meta
description, canonical, Open Graph e dados estruturados. Também escreve
`sitemap.xml` e `robots.txt`.

```bash
node ferramentas/gerar-paginas.js
```

A hospedagem roda esse mesmo comando no deploy, então o que ele gera
**está no `.gitignore` de propósito** — `/edificios/`, `/blog/`,
`sitemap.xml`, `robots.txt` e `assets/css/marins-layout.css`. Rode local
para conferir o resultado; não tente commitar o que saiu dele.

## Publicar

Publicar é dar push. Não há comando de deploy.

```bash
node ferramentas/versao.js          # se mexeu em CSS/JS
node ferramentas/gerar-paginas.js   # se mexeu em dados.js/blog.js
git add -A
git commit -m "..."
git push
```

O Cloudflare Pages reconstrói sozinho a partir da `main`.

### Conferir se publicou de verdade

O build do Cloudflare já deixou de rodar depois de um push **sem avisar
e sem dar erro** — o site ficou parado numa versão antiga por dois dias.
Como a Vercel serve o mesmo repositório, comparar as duas denuncia o
problema na hora:

```bash
curl -s https://www.marinsengenharia.com.br | grep -o '?v=[0-9-]*' | head -1
curl -s https://marins-engenharia.vercel.app | grep -o '?v=[0-9-]*' | head -1
```

Se os números baterem com o que está no repositório, publicou. Se o
Cloudflare estiver atrás, um commit vazio costuma destravar:

```bash
git commit --allow-empty -m "Forcar rebuild" && git push
```

## O que não está no Git

Existe nesta máquina e não vai para o repositório (`.gitignore`):

- `.vercel/` — ligação desta pasta com o projeto da Vercel
- `/edificios/`, `/blog/`, `sitemap.xml`, `robots.txt` — gerados no deploy
- `ferramentas/lixeira/` — fotos que o organizador removeu
- `ferramentas/marketing/saida/` — imagens geradas para o Instagram
- `ferramentas/marketing/fotos-obra/` — fotos de obra que o usuário mandou

> Por isso use a pasta que já existe neste computador em vez de clonar
> de novo: um clone limpo vem sem as fotos de obra e sem o material de
> marketing.

## Ferramentas

Todas em `ferramentas/`. Nenhuma precisa de instalação além de Node e,
para o marketing, Python com Pillow.

### `organizador.html` + `organizador.js` — organizador de fotos

```bash
node ferramentas/organizador.js
```

Abre em <http://localhost:5191>. Permite renomear, reordenar e remover
as fotos de cada edifício, com rascunho por prédio. Ao salvar, grava em
`galerias.js` e já sobe a versão dos arquivos sozinho. As fotos
removidas vão para `ferramentas/lixeira/`, não são apagadas.

### `versao.js` e `gerar-paginas.js`

Descritos acima.

### `marketing/` — peças para o Instagram

Geradores em Python (precisam de Pillow). Produzem PNG na identidade do
site: fundo claro, Raleway, azul `#00378A`, canto reto, amarelo só como
filete.

```bash
python ferramentas/marketing/story.py obra --foto <caminho> --titulo "Terreno *nivelado*" --texto "..." --data "15 de novembro de 2026"
python ferramentas/marketing/carrossel.py ferramentas/marketing/roteiros/obra-nova.json
```

Nos títulos, o trecho entre asteriscos sai na cor de destaque — é o
padrão do feed ("Fundada em `*2001*`").

> O carrossel atual do Edifício Trezzano foi refeito no Canva, porque o
> usuário quis poder editar por lá:
> <https://www.canva.com/d/wDNJy5USDkaBxQJ>
> Os geradores em Python continuam valendo para produzir em lote.

## Identidade visual

Definida em `PROMPT.md`, na raiz do repositório. O resumo:

| Papel | Hex | Onde |
|---|---|---|
| Azul Marins | `#00378A` | Venda, botões primários, títulos |
| Azul profundo | `#002255` | Hero, rodapé, fundos densos |
| Amarelo Marins | `#FFCC02` | Locação, filetes, CTA de WhatsApp |
| Neve / Névoa | `#F3F5FA` / `#E6EBF4` | Fundos claros |
| Tinta / Cinza | `#0C1626` / `#5A6478` | Texto |

Duas regras que vêm de decisões já tomadas:

- **Azul é venda, amarelo é locação.** A pessoa percebe que mudou de
  assunto antes de ler o título.
- O amarelo `#FFCC02` não tem contraste para texto sobre branco. Texto
  amarelo em fundo claro usa `#B88A00`.
- **Cantos retos.** O `PROMPT.md` original pedia 6 px e 10 px, mas o
  usuário pediu depois que tudo ficasse quadrado, e o site está assim.
  Vale o que está no CSS.
