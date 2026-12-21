# Passar o site da Marins para outra conta — comece por aqui

Esta pasta existe para uma sessão nova do Claude Code, em outra conta,
assumir o site da Marins Engenharia sem depender de nada que ficou na
conta anterior.

**Cole o conteúdo deste arquivo no chat novo.** Ele é o roteiro; os
outros três entram quando forem citados.

## O que é este projeto

Site institucional da Marins Engenharia, construtora de São Carlos (SP).
HTML, CSS e JavaScript puro. **Sem framework, sem build, sem banco de
dados, sem `npm install`.** Não existe `package.json`.

- No ar: <https://www.marinsengenharia.com.br>
- Repositório: <https://github.com/brenonmarins04-maker/Marins-Engenharia> (público, branch `main`)
- Pasta neste computador: `C:\Users\breno\OneDrive\Desktop\Engenharia\marins-engenharia`

> **Não há Supabase neste projeto.** Nem Supabase, nem API, nem login,
> nem backend de espécie alguma. Se a conversa citar Supabase, é de
> outro projeto do usuário (BuzzUp, Espuma, Metas Internas), não deste.

## Setup em 10 minutos

1. **Abrir a pasta que já existe neste computador.** O repositório já
   está clonado em `C:\Users\breno\OneDrive\Desktop\Engenharia\marins-engenharia`,
   com o histórico completo. Não clone de novo: a pasta local tem coisas
   que não vão para o Git (ver `projeto.md`, seção "O que não está no Git").

   **Sincronize antes de mexer em qualquer coisa:**
   ```
   git pull --rebase origin main
   ```
   A rotina de blog publica direto no repositório (ver `pendencias.md`),
   então a pasta local fica para trás sozinha, sem ninguém fazer nada.

   Se precisar de uma cópia limpa em outra máquina:
   ```
   git clone https://github.com/brenonmarins04-maker/Marins-Engenharia.git
   ```

2. **Conferir as ferramentas.** Já instaladas nesta máquina:
   Node 24, Python 3.11 e GitHub CLI 2.93.
   ```
   node --version && python --version && gh --version
   ```

3. **Conectar as contas.** Siga `contas.md`. São três: GitHub (publicar),
   Vercel (cópia secundária) e Cloudflare (hospedagem principal e DNS).
   **Nenhuma senha ou token está nesta pasta** — o login é feito pelo
   próprio usuário, no navegador. Peça para ele fazer; não peça a senha.

4. **Rodar local e conferir.** O site monta o conteúdo por JavaScript,
   então abrir o `index.html` com dois cliques não funciona:
   ```
   python -m http.server 8000
   ```
   e acesse <http://localhost:8000>.

5. **Ler `projeto.md`** antes do primeiro commit. Tem duas regras que,
   se forem ignoradas, quebram o site em produção sem dar erro local.

## Os outros arquivos

| Arquivo | Para quê |
|---|---|
| `contas.md` | Conectar GitHub, Vercel e Cloudflare. Onde mora o domínio e o e-mail. |
| `projeto.md` | Como o site funciona, onde fica o conteúdo, como publicar, as ferramentas. |
| `pendencias.md` | O que ficou em aberto, com o contexto de cada item. |

## Como o usuário trabalha

Levantado ao longo de meses de conversa, vale a pena respeitar:

- **Fala em português.** Responda em português.
- **Não quer conteúdo inventado.** Número, prazo ou estatística só entra
  se estiver em `dados.js`, no projeto arquitetônico ou se ele confirmar.
  Ele já corrigiu isso mais de uma vez.
- **Não quer foto de banco de imagem** representando obra da Marins.
  Foto de obra é foto que ele mandou.
- **Prefere ver o resultado.** Mostre a página rodando ou a imagem
  gerada, não só a descrição do que mudou.
- **Migrações de banco, quando existirem em outros projetos, ele aplica
  na mão.** Aqui não se aplica — não há banco.
