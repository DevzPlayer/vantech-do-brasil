// Hash e verificacao de senha (so no servidor, Node). Formato: scrypt.<sal>.<hash>
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function gerarHash(senha: string): string {
  const sal = randomBytes(16);
  const hash = scryptSync(senha, sal, 64);
  return `scrypt.${sal.toString("base64url")}.${hash.toString("base64url")}`;
}

// Hash falso: gasta o mesmo tempo quando o usuario nao existe.
const FALSO = gerarHash("nao-existe-" + randomBytes(8).toString("hex"));

function verificarHash(senha: string, guardado: string): boolean {
  const [tipo, sal, hash] = guardado.split(".");
  if (tipo !== "scrypt" || !sal || !hash) return false;
  const esperado = Buffer.from(hash, "base64url");
  const calculado = scryptSync(senha, Buffer.from(sal, "base64url"), esperado.length);
  return esperado.length === calculado.length && timingSafeEqual(esperado, calculado);
}

/** guardado = hash do banco, ou null se o usuario nao existe. */
export function conferirSenha(senha: string, guardado: string | null): boolean {
  const ok = verificarHash(senha, guardado ?? FALSO);
  return guardado !== null && ok;
}
