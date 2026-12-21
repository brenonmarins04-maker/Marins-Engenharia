# Contas e acessos

> **Esta pasta não contém senha, token, chave nem código de verificação,
> e não deve passar a conter.** Todo login abaixo é feito pelo próprio
> usuário, na interface oficial do serviço. Se uma sessão do Claude
> pedir a senha dele, está errado: o certo é disparar o fluxo de login e
> deixar ele digitar.

São três serviços. O domínio e o e-mail aparecem no fim porque mexer
neles é raro — e arriscado.

---

## 1. GitHub — onde o código mora

Repositório: `brenonmarins04-maker/Marins-Engenharia`
Visibilidade: **público**. Branch padrão: `main`.

Como é público, **ler e clonar não precisa de login nenhum**. Só
publicar precisa.

Para publicar a partir da conta nova, o usuário roda no terminal dele:

```bash
gh auth login
```

Ele escolhe `GitHub.com` → `HTTPS` → autenticar pelo navegador, e
confirma o código na tela. Depois disso o `git push` funciona.

Confira com:

```bash
gh auth status
```

**Detalhe importante:** a conta nova precisa ter permissão de escrita
nesse repositório. Como o repositório pertence a `brenonmarins04-maker`,
há duas saídas, e **a escolha é do usuário**:

- **Adicionar a conta nova como colaboradora** (mantém um repositório
  só, um histórico só — é o recomendado). Em
  `github.com/brenonmarins04-maker/Marins-Engenharia` →
  *Settings* → *Collaborators* → *Add people*.
- **Transferir o repositório** para a conta nova. Funciona, mas quebra
  as ligações de deploy do Cloudflare e da Vercel, que teriam que ser
  reconectadas.

Se ele só quiser testar sem publicar, nada disso é necessário: clonar e
rodar local já funciona.

---

## 2. Cloudflare Pages — a hospedagem principal

É daqui que sai o site que o público vê.

- Projeto: **`marins-engenharia`** (nome em `wrangler.toml`)
- Build: `node ferramentas/gerar-paginas.js`
- Saída: `.` (a própria raiz)
- Domínio ligado: `www.marinsengenharia.com.br`

O deploy é automático: todo `push` na `main` dispara um build. **Não
existe comando de deploy para rodar** — publicar é dar push.

Para o Claude acompanhar um build, o caminho é o painel:
<https://dash.cloudflare.com> → *Workers & Pages* → `marins-engenharia`.
O usuário entra com a conta Cloudflare dele.

> **Armadilha real, já aconteceu:** o build do Cloudflare pode
> simplesmente não rodar depois de um push, sem avisar. O site fica
> parado numa versão antiga e nada acusa erro. Como detectar está em
> `projeto.md`, seção "Conferir se publicou de verdade".

---

## 3. Vercel — a cópia secundária

O mesmo repositório também está ligado à Vercel. **Não é o site
oficial.** Serve como canário: quando o Cloudflare trava sem avisar, a
Vercel já está na versão nova e a diferença entre as duas denuncia o
problema.

- Configuração: `vercel.json` na raiz (redirecionamentos 301 das URLs
  antigas do Wix, cabeçalhos de cache, `cleanUrls`)
- A pasta `.vercel/` existe localmente e **está no `.gitignore`** — é a
  ligação desta máquina com o projeto, não vai para o repositório.

Para a conta nova se ligar à Vercel:

```bash
npx vercel login
npx vercel link
```

O `login` abre o navegador. O `link` pergunta a qual projeto a pasta
corresponde — escolher o projeto já existente, **não criar um novo**,
senão passam a existir dois.

Isso só é necessário se ele quiser rodar comandos da Vercel pelo
terminal. Para o deploy automático funcionar, basta o push no GitHub.

---

## 4. Domínio e e-mail — mexer só com motivo

Este bloco é informativo. Não precisa de nada para editar o site.

- **Registrador: Registro.br.** É onde o domínio `marinsengenharia.com.br`
  está registrado. No Registro.br, o campo "Provedor de serviços" fica
  **sem provedor selecionado** — os servidores DNS apontam direto para o
  Cloudflare. Está certo assim; não mexer.
- **DNS: Cloudflare.** Todo registro (A, CNAME, MX) é administrado lá.
- **E-mail: UOL.** Os registros de e-mail (MX e afins) **precisam ficar
  como "DNS only"** no Cloudflare — a nuvem cinza, não a laranja. Se
  alguém proxiar um registro de e-mail, o e-mail da empresa para de
  funcionar.

> Antes de alterar qualquer registro de DNS, confirme com o usuário. O
> e-mail da empresa depende dessa zona.

---

## O que **não** existe neste projeto

Para a sessão nova não sair procurando:

- Supabase, Postgres ou banco de dados de qualquer tipo
- API, backend, função serverless ou rota de servidor
- Variável de ambiente, arquivo `.env`, chave de API
- `package.json`, `node_modules`, etapa de `npm install`
- Analytics instalado (está pendente — ver `pendencias.md`)

O formulário de contato não tem servidor: sem webhook configurado em
`dados.js`, ele abre o WhatsApp com a mensagem montada.
