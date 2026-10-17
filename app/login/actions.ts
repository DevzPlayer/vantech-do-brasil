"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, DURACAO_MS, criarToken, segredoConfigurado } from "@/lib/auth";
import { conferirSenha } from "@/lib/senha";
import { bloqueado, falhou, sucesso } from "@/lib/limite";
import {
  buscarUsuario,
  estaBloqueado,
  registrarFalha,
  registrarSucesso,
  supabaseConfigurado,
} from "@/lib/usuarios";

export type Estado = { erro?: string } | null;

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function entrar(_anterior: Estado, dados: FormData): Promise<Estado> {
  const usuario = String(dados.get("usuario") ?? "").trim().toLowerCase().slice(0, 60);
  const senha = String(dados.get("senha") ?? "").slice(0, 200);
  const proximo = String(dados.get("proximo") ?? "");

  if (!segredoConfigurado() || !supabaseConfigurado()) {
    return { erro: "O acesso ainda não foi configurado no servidor." };
  }
  if (!usuario || !senha) return { erro: "Informe usuário e senha." };

  // Limite por IP (memoria) + limite por usuario (no banco, sobrevive a reinicios).
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "?";
  const chaves = [`ip:${ip}`];
  if (bloqueado(chaves) > 0) return { erro: "Muitas tentativas. Tente novamente mais tarde." };

  let registro;
  try {
    registro = await buscarUsuario(usuario);
  } catch {
    return { erro: "Serviço indisponível no momento. Tente novamente." };
  }

  if (registro && estaBloqueado(registro) > 0) {
    return { erro: "Muitas tentativas. Tente novamente mais tarde." };
  }

  // Sempre confere a senha (com hash falso se o usuario nao existe) para nao revelar nada pelo tempo.
  const ok = conferirSenha(senha, registro?.senha_hash ?? null) && registro?.ativo === true;

  if (!ok) {
    falhou(chaves);
    try {
      if (registro && registro.ativo) await registrarFalha(registro);
    } catch {
      /* falha ao registrar nao muda a resposta */
    }
    await espera(700);
    return { erro: "Usuário ou senha incorretos." };
  }

  sucesso(chaves);
  try {
    await registrarSucesso(registro!);
  } catch {
    /* idem */
  }

  const token = await criarToken(registro!.usuario, registro!.papel);
  if (!token) return { erro: "O acesso ainda não foi configurado no servidor." };

  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(DURACAO_MS / 1000),
  });

  // So aceita voltar para dentro do painel (evita redirecionamento para outro site).
  redirect(/^\/painel(\/|$|\?)/.test(proximo) && !proximo.startsWith("//") ? proximo : "/painel");
}

export async function sair() {
  (await cookies()).delete(COOKIE);
  redirect("/login");
}
