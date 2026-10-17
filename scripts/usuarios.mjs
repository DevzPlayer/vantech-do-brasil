// Gerencia os usuarios do painel no Supabase (rode na pasta do site).
//   node scripts/usuarios.mjs segredo                          gera o AUTH_SECRET
//   node scripts/usuarios.mjs criar <usuario> [admin|atendente] [nome completo]
//   node scripts/usuarios.mjs senha <usuario>                  troca a senha
//   node scripts/usuarios.mjs desativar <usuario>
//   node scripts/usuarios.mjs ativar <usuario>
//   node scripts/usuarios.mjs listar
// Le SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY do .env.local.
import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";

const [cmd, usuarioArg, ...resto] = process.argv.slice(2);

// ---- .env.local (parser simples)
for (const arq of [".env.local", ".env"]) {
  if (!existsSync(arq)) continue;
  for (const linha of readFileSync(arq, "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (!m || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

if (cmd === "segredo") {
  console.log("AUTH_SECRET=" + randomBytes(48).toString("base64url"));
  process.exit(0);
}

const URL_BASE = (process.env.SUPABASE_URL ?? "").replace(/\/$/, "");
const CHAVE = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

function ajuda() {
  console.log(
    "Uso:\n  node scripts/usuarios.mjs segredo\n  node scripts/usuarios.mjs criar <usuario> [admin|atendente] [nome]\n  node scripts/usuarios.mjs senha <usuario>\n  node scripts/usuarios.mjs desativar|ativar <usuario>\n  node scripts/usuarios.mjs listar",
  );
  process.exit(1);
}
if (!["criar", "senha", "desativar", "ativar", "listar"].includes(cmd ?? "")) ajuda();
if (!URL_BASE || !CHAVE) {
  console.error("Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY no .env.local.");
  process.exit(1);
}

const cab = { apikey: CHAVE, "Content-Type": "application/json" };
if (CHAVE.startsWith("eyJ")) cab.Authorization = `Bearer ${CHAVE}`;
const api = (q) => `${URL_BASE}/rest/v1/painel_usuarios?${q}`;

async function chamar(url, opcoes = {}) {
  const r = await fetch(url, { ...opcoes, headers: { ...cab, ...(opcoes.headers ?? {}) } });
  if (!r.ok) {
    console.error(`Erro do Supabase (${r.status}):`, await r.text());
    process.exit(1);
  }
  return r;
}

function pedirSenha(texto) {
  return new Promise((resolve) => {
    process.stdout.write(texto);
    const stdin = process.stdin;
    stdin.setRawMode?.(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let s = "";
    const f = (c) => {
      for (const ch of c) {
        if (ch === "\r" || ch === "\n" || ch === "\u0004") {
          stdin.setRawMode?.(false);
          stdin.pause();
          stdin.removeListener("data", f);
          process.stdout.write("\n");
          return resolve(s);
        }
        if (ch === "\u0003") process.exit(1);
        if (ch === "\u007f" || ch === "\b") s = s.slice(0, -1);
        else s += ch;
      }
    };
    stdin.on("data", f);
  });
}

async function novaSenhaHash() {
  const s1 = await pedirSenha("Senha: ");
  const s2 = await pedirSenha("Repita a senha: ");
  if (s1 !== s2) { console.error("As senhas nao conferem."); process.exit(1); }
  if (s1.length < 10) { console.error("Use pelo menos 10 caracteres."); process.exit(1); }
  const sal = randomBytes(16);
  const hash = scryptSync(s1, sal, 64);
  return `scrypt.${sal.toString("base64url")}.${hash.toString("base64url")}`;
}

const usuario = (usuarioArg ?? "").toLowerCase();
if (cmd !== "listar" && !/^[a-z0-9._-]{3,40}$/.test(usuario)) {
  console.error("Usuario invalido: use 3 a 40 caracteres entre letras minusculas, numeros, ponto, hifen ou sublinhado.");
  process.exit(1);
}

if (cmd === "listar") {
  const r = await chamar(api("select=usuario,nome,papel,ativo,ultimo_login&order=criado_em"));
  const lista = await r.json();
  if (!lista.length) console.log("Nenhum usuario cadastrado.");
  for (const u of lista)
    console.log(`${u.ativo ? "ativo  " : "INATIVO"}  ${u.usuario.padEnd(20)} ${u.papel.padEnd(10)} ${u.nome ?? ""}  (ultimo login: ${u.ultimo_login ?? "nunca"})`);
}

if (cmd === "criar") {
  let papel = "atendente";
  let nomeParts = resto;
  if (resto[0] === "admin" || resto[0] === "atendente") { papel = resto[0]; nomeParts = resto.slice(1); }
  const senha_hash = await novaSenhaHash();
  await chamar(api(""), {
    method: "POST",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ usuario, nome: nomeParts.join(" ") || null, papel, senha_hash }),
  });
  console.log(`Usuario "${usuario}" criado (${papel}).`);
}

if (cmd === "senha") {
  const senha_hash = await novaSenhaHash();
  const r = await chamar(api(`usuario=eq.${encodeURIComponent(usuario)}`), {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ senha_hash, tentativas: 0, bloqueado_ate: null }),
  });
  console.log((await r.json()).length ? "Senha trocada." : "Usuario nao encontrado.");
}

if (cmd === "desativar" || cmd === "ativar") {
  const r = await chamar(api(`usuario=eq.${encodeURIComponent(usuario)}`), {
    method: "PATCH",
    headers: { Prefer: "return=representation" },
    body: JSON.stringify({ ativo: cmd === "ativar" }),
  });
  console.log((await r.json()).length ? `Usuario ${cmd === "ativar" ? "ativado" : "desativado"}.` : "Usuario nao encontrado.");
}
