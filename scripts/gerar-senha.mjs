// Gera a linha de usuario/senha e o segredo de sessao para o .env.local
//   node scripts/gerar-senha.mjs matheus      (pede a senha, sem mostrar)
//   node scripts/gerar-senha.mjs --segredo    (gera o AUTH_SECRET)
import { randomBytes, scryptSync } from "node:crypto";

const arg = process.argv[2];

if (arg === "--segredo") {
  console.log("AUTH_SECRET=" + randomBytes(48).toString("base64url"));
  process.exit(0);
}
if (!arg) {
  console.log("Uso: node scripts/gerar-senha.mjs <usuario>   |   node scripts/gerar-senha.mjs --segredo");
  process.exit(1);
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

const senha = await pedirSenha(`Senha para "${arg}": `);
const conf = await pedirSenha("Repita a senha: ");
if (senha !== conf) { console.error("As senhas nao conferem."); process.exit(1); }
if (senha.length < 10) { console.error("Use pelo menos 10 caracteres."); process.exit(1); }

const sal = randomBytes(16);
const hash = scryptSync(senha, sal, 64);
console.log("\nCole em .env.local (varios usuarios: separe por ponto e virgula):\n");
console.log(`PAINEL_USUARIOS="${arg.toLowerCase()}:scrypt.${sal.toString("base64url")}.${hash.toString("base64url")}"`);
