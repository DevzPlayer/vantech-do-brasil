// Sessao assinada (HMAC-SHA256) guardada em cookie httpOnly.
// Usa so Web Crypto, entao funciona no proxy, em server actions e em paginas.
export const COOKIE = "vt_sess";
export const DURACAO_MS = 12 * 60 * 60 * 1000; // 12 horas

const enc = new TextEncoder();

function paraB64Url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function deB64Url(txt: string): Uint8Array {
  const b64 = txt.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (txt.length % 4)) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function assinar(dados: string, segredo: string): Promise<string> {
  const chave = await crypto.subtle.importKey(
    "raw",
    enc.encode(segredo),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", chave, enc.encode(dados));
  return paraB64Url(new Uint8Array(sig));
}

// Comparacao em tempo constante.
function iguais(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function segredoConfigurado(): string | null {
  const s = process.env.AUTH_SECRET;
  return s && s.length >= 32 ? s : null;
}

export type Papel = "admin" | "atendente";
export type Sessao = { usuario: string; papel: Papel; expira: number };

export async function criarToken(usuario: string, papel: Papel): Promise<string | null> {
  const segredo = segredoConfigurado();
  if (!segredo) return null;
  const payload = paraB64Url(
    enc.encode(JSON.stringify({ u: usuario, p: papel, e: Date.now() + DURACAO_MS })),
  );
  return `${payload}.${await assinar(payload, segredo)}`;
}

export async function lerToken(token: string | undefined | null): Promise<Sessao | null> {
  const segredo = segredoConfigurado();
  if (!segredo || !token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (!iguais(sig, await assinar(payload, segredo))) return null;
  try {
    const d = JSON.parse(new TextDecoder().decode(deB64Url(payload))) as {
      u?: string;
      p?: string;
      e?: number;
    };
    if (typeof d.u !== "string" || typeof d.e !== "number" || d.e < Date.now()) return null;
    const papel: Papel = d.p === "admin" ? "admin" : "atendente";
    return { usuario: d.u, papel, expira: d.e };
  } catch {
    return null;
  }
}
