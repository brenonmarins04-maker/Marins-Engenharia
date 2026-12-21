# O que ficou em aberto

Situação em 18 de novembro de 2026. Cada item traz o contexto, porque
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
A home exibe "100% no prazo", além de 11 prédios, 350 casas e 550
famílias. **Esses números nunca foram verificados.** Enquanto não
forem, não crie conteúdo novo que dependa de prazo de entrega ou que
repita o "100%". O usuário já corrigiu conteúdo inventado antes e não
quer que se repita.

### Corrigir "Ferreto" na arte do Instagram
Na carta do mapa do carrossel do Canva está escrito "Ferreto", com um
T. O nome do prédio é **Ferretto**, como em `dados.js`. Isso é só na
arte do Canva — o site está certo.

## Técnico

### Analytics
O site não tem nenhuma medição instalada. Sem isso não dá para
responder se uma mudança melhorou ou piorou o tráfego — e essa pergunta
já apareceu, quando a empresa estranhou a queda de alcance.
Recomendação: Cloudflare Web Analytics, que é um script só, sem cookie
e sem custo, e a hospedagem já é Cloudflare.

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
