# O que ficou em aberto

Situação em 21 de dezembro de 2026. Cada item traz o contexto, porque
sem ele é fácil tomar a decisão errada.

## Precisa do usuário

### Fotos reais de demolição, cortina de contenção e terraplenagem
O carrossel do Edifício Trezzano tem uma carta sobre as três primeiras
etapas da obra, hoje só com texto. Faltam as fotos.

**Não resolva com banco de imagem.** Já foi tentado: a geração
automática do Canva colocou uma escavadeira genérica e a foto foi
removida. Uma imagem de banco representando obra da Marins dá a
entender que é obra deles, e não é. Peça as fotos ao usuário.

### Confirmar se um dos banheiros do 64 m² é suíte
As tipologias do Trezzano foram lidas no projeto arquitetônico: 64 m²
com 2 dormitórios e 2 banheiros, 45 m² com 1 e 1. A planta não deixa
claro se um dos dois banheiros do 64 m² é suíte. Enquanto não
confirmar, o material diz "2 banheiros", sem afirmar suíte.

### Verificar os números institucionais
Conferido em 21/12/2026: os números citados antes neste arquivo ("100%
no prazo", 11 prédios, 350 casas, 550 famílias) **não estão mais no
site**. A home hoje exibe apenas "25 anos em São Carlos" e "Até 4
meses de antecedência na entrega".

O que continua sem verificação é o **"Até 4 meses de antecedência"**,
que aparece em três lugares de `dados.js`: no carrossel do topo, no
bloco de números da home e na página Quem Somos. **Essa afirmação
nunca foi checada contra as obras.** Enquanto não for, não crie
conteúdo novo que dependa de prazo de entrega. O usuário já corrigiu
conteúdo inventado antes e não quer que se repita.

### Corrigir "Ferreto" na arte do Instagram
Na carta do mapa do carrossel do Canva está escrito "Ferreto", com um
T. O nome do prédio é **Ferretto**, como em `dados.js`. Isso é só na
arte do Canva — o site está certo.

## Técnico

### Analytics — já existe, ao contrário do que este arquivo dizia
Corrigido em 21/12/2026. O **Cloudflare Web Analytics está ativo** no
site. O beacon não aparece no repositório porque a Cloudflare o injeta
na borda, o que explica por que ninguém lembrava dele.

Onde ver: `dash.cloudflare.com` → **conta** (não o domínio) →
*Analytics & Logs* → *Web Analytics*. O painel do domínio
(*Analytics → Visitors*) é outro: mostra o tráfego somado, incluindo
robôs, e não separa por página.

Leitura de 30 dias até 21/12/2026: 6,19 mil visualizações no site,
3,19 mil só na home. Detalhe em `docs/analise-trafego-2026-12.md`.

### Redirecionamento do domínio sem www
`www.marinsengenharia.com.br` é o endereço oficial. Vale uma regra 301
do domínio sem `www` para o com `www`, para não dividir o sinal de SEO
entre dois endereços.

### Manter o projeto da Vercel
Em algum momento se cogitou apagar o projeto da Vercel por ser
duplicado. **Vale manter.** Foi ele que denunciou o build travado do
Cloudflare — serve de canário. Está explicado em `projeto.md`, seção
"Conferir se publicou de verdade".

## Rotinas que não vão junto

### A rotina de blog não migra — e continua publicando
Existe uma rotina na nuvem publicando um post de blog às 9h, segunda,
quarta e sexta. **Ela está presa à conta anterior do Claude** e não
passa para a conta nova.

**Ela está ativa agora.** Em 18/11/2026 o repositório tinha dois posts
publicados por ela que a cópia local ainda não tinha. Duas consequências
práticas:

- **Dê `git pull --rebase origin main` antes de começar a trabalhar**,
  sempre. Senão você edita por cima de uma base velha.
- Enquanto a rotina não for desligada na conta antiga, ela vai continuar
  escrevendo na `main` sem a conta nova saber. Se a intenção é migrar de
  vez, desligar a rotina antiga é parte da migração — e aí o blog para
  de sair até ser recriado.

Duas coisas a saber antes de recriar:

- A cadência original era diária e **bateu no limite semanal da conta**,
  falhando dois dias seguidos. Por isso virou três vezes por semana.
  Se recriar, comece em três por semana, não em diária.
- Cada post precisa de foto nova. O repositório de fotos não é
  infinito; o gargalo do blog é foto, não texto.

O método de escrita dos posts está documentado no cabeçalho de
`assets/js/blog.js`, e os posts existentes servem de modelo: cabeçalho
da marca, bloco SEO, título, resumo, introdução, seções H2, tabela, FAQ,
CTA e fontes. Sem emoji e sem exclamação.

### Calendário de posts até 31/12
Existe um plano de publicações do Instagram até o fim do ano, feito em
documento separado, fora do repositório. Se o usuário quiser retomar,
peça o link — ele tem.

## Decisões já tomadas, para não refazer a discussão

- **Wix:** o site saiu do Wix. Os redirecionamentos 301 das URLs antigas
  estão em `vercel.json`. Não recrie nada lá.
- **Mapa na home:** foi pedido e depois removido, a pedido do usuário.
  Não traga de volta sem ele pedir.
- **Botão de WhatsApp:** sem contorno branco.
- **Cantos:** quadrados em tudo — cards, botões, fotos.
- **Datas do blog:** dia, mês e ano por extenso ("13 de novembro de
  2026"), não só mês e ano.
- **Fotos nas artes:** sangram de ponta a ponta, sem filete branco.
- **Imagem do prédio:** o render do Trezzano é do arquiteto. Não gere
  imagem de prédio por IA — seria inventar a aparência de um produto que
  vai ser vendido.
