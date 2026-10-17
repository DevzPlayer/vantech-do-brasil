// Acesso a tabela painel_usuarios no Supabase (REST/PostgREST), so no servidor.
// Sem dependencias: usa fetch. A chave secreta NUNCA vai para o navegador.
import type { Papel } from "@/lib/auth";

export type Usuario = {
  id: string;
  usuario: string;
  nome: string | null;
  senha_hash: string;
  papel: Papel;
  ativo: boolean;
  tentativas: number;
  bloqueado_ate: string | null;
};

const TABELA = "painel_usuarios";
const MAX_TENTATIVAS = 5;
const BLOQUEIO_MS = 15 * 60 * 1000;
const FORMATO_USUARIO = /^[a-z0-9._-]{3,40}$/;

export function supabaseConfigurado(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

function cabecalhos(extra?: Record<string, string>): Record<string, string> {
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY as string;
  const h: Record<string, string> = { apikey: chave, "Content-Type": "application/json", ...extra };
  // Chave legada (service_role) e um JWT e vai tambem em Authorization; as novas (sb_secret_) nao.
  if (chave.startsWith("eyJ")) h.Authorization = `Bearer ${chave}`;
  return h;
}

function url(consulta: string): string {
  return `${(process.env.SUPABASE_URL as string).replace(/\/$/, "")}/rest/v1/${TABELA}?${consulta}`;
}

export async function buscarUsuario(nome: string): Promise<Usuario | null> {
  const u = nome.trim().toLowerCase();
  if (!FORMATO_USUARIO.test(u)) return null; // tambem evita injecao no filtro
  const r = await fetch(
    url(
      `usuario=eq.${encodeURIComponent(u)}&select=id,usuario,nome,senha_hash,papel,ativo,tentativas,bloqueado_ate&limit=1`,
    ),
    { headers: cabecalhos(), cache: "no-store" },
  );
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  const lista = (await r.json()) as Usuario[];
  return lista[0] ?? null;
}

async function atualizar(id: string, campos: Record<string, unknown>) {
  const r = await fetch(url(`id=eq.${encodeURIComponent(id)}`), {
    method: "PATCH",
    headers: cabecalhos({ Prefer: "return=minimal" }),
    body: JSON.stringify(campos),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
}

export function estaBloqueado(u: Usuario): number {
  if (!u.bloqueado_ate) return 0;
  return Math.max(0, new Date(u.bloqueado_ate).getTime() - Date.now());
}

export async function registrarFalha(u: Usuario) {
  const n = u.tentativas + 1;
  if (n >= MAX_TENTATIVAS) {
    await atualizar(u.id, {
      tentativas: 0,
      bloqueado_ate: new Date(Date.now() + BLOQUEIO_MS).toISOString(),
    });
  } else {
    await atualizar(u.id, { tentativas: n });
  }
}

export async function registrarSucesso(u: Usuario) {
  await atualizar(u.id, {
    tentativas: 0,
    bloqueado_ate: null,
    ultimo_login: new Date().toISOString(),
  });
}
