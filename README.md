# Vantech

Site da [Vantech](https://www.vantechdobrasil.com.br), empresa de engenharia, telecomunicações e energia. Tem as páginas da empresa, um chat ligado ao WhatsApp dos atendentes e uma área restrita com login.

**[Abrir o site](https://www.vantechdobrasil.com.br)**

```mermaid
flowchart LR
  V["Visitante"] --> S["Site<br>Next.js na Vercel"]
  S -- "/socket.io" --> C["Servidor do chat<br>Node.js"]
  C --> W["WhatsApp<br>dos atendentes"]
  S -- "/painel" --> B["Supabase<br>usuários"]
```

## O que tem aqui

| Pasta | O que é |
| --- | --- |
| `app/` | Páginas do site, login e painel |
| `components/` e `lib/` | Partes das telas e regras do servidor |
| `chat-server/` | Servidor do chat, que roda separado do site |
| `superbase/schema.sql` | Tabela de usuários do painel |
| `scripts/usuarios.mjs` | Cria e administra os usuários do painel |

Feito com Next.js 16, React 19, TypeScript e Tailwind CSS 4. O chat usa Express, Socket.IO e Baileys.

## Rodar o site

Precisa do Node.js 20 ou mais novo.

```bash
npm install
cp env.example .env.local
npm run dev
```

O site abre em `http://localhost:6600`. As páginas públicas funcionam sem preencher nada no `.env.local`.

## Rodar o chat

O chat fica num processo à parte porque a conexão com o WhatsApp precisa ficar aberta o tempo todo.

```bash
cd chat-server
npm install
cp env.example .env
npm start
```

Na primeira vez, ele mostra um QR code no terminal para conectar o WhatsApp. Se `BOT_PAIRING_NUMBER` estiver preenchido, mostra um código no lugar do QR.

Os atendentes podem vir de `AGENT_NUMBERS` ou se cadastrar mandando `/entrar SENHA` para o WhatsApp do chat. Para saber se está no ar, abra `/health`.

## Rodar o painel

O painel mostra o login e a tela inicial. Os módulos de conversas, atendentes e histórico ainda não foram feitos.

1. Rode `superbase/schema.sql` no SQL Editor do Supabase.
2. Preencha `AUTH_SECRET`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` no `.env.local`.
3. Crie o primeiro usuário:

```bash
node scripts/usuarios.mjs segredo                      # gera o AUTH_SECRET
node scripts/usuarios.mjs criar maria admin Maria Silva
```

O mesmo script troca senha (`senha`), bloqueia (`desativar`), libera (`ativar`) e lista (`listar`).

### Como o login é protegido

- A senha é guardada só como hash `scrypt`, com sal próprio.
- Cinco erros seguidos bloqueiam o usuário por 15 minutos. Também há um limite por IP.
- A mensagem de erro é a mesma para usuário errado e senha errada, e o hash é calculado nos dois casos.
- A tabela tem RLS ligado e nenhuma permissão para a chave pública: só o servidor do site lê.
- O painel confere no banco, a cada abertura, se o usuário continua ativo. Quem foi desativado sai na hora.

## Variáveis

| Variável | Onde | Para que serve |
| --- | --- | --- |
| `AUTH_SECRET` | site | Assina a sessão do painel |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | site, só no servidor | Acesso à tabela de usuários |
| `CHAT_PROXY_TARGET` | site | Para onde o site repassa `/socket.io` |
| `NEXT_PUBLIC_CHAT_URL` | site | Endereço público do chat, se não usar o repasse |
| `PORT`, `ALLOWED_ORIGINS` | chat | Porta e sites que podem abrir o chat |
| `AGENT_NUMBERS`, `AGENT_PIN` | chat | Quem atende e a senha para se cadastrar |
| `BOT_PAIRING_NUMBER` | chat | Conecta o WhatsApp por código, sem QR |
