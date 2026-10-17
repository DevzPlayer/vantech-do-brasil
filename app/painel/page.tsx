import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { COOKIE, lerToken } from "@/lib/auth";
import { sair } from "@/app/login/actions";
import { buscarUsuario } from "@/lib/usuarios";

export const metadata: Metadata = {
  title: "Painel | Vantech",
  robots: { index: false, follow: false },
};

const modulos = [
  { titulo: "Conversas do site", texto: "Atender os visitantes que chamam pelo chat do site.", icon: "M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.8-1L4 20z" },
  { titulo: "Atendentes", texto: "Cadastrar e gerenciar quem pode atender.", icon: "M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M15 4.1a3.5 3.5 0 010 6.8" },
  { titulo: "Histórico", texto: "Consultar atendimentos já encerrados.", icon: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2" },
];

async function Conteudo() {
  const sessao = await lerToken((await cookies()).get(COOKIE)?.value);
  if (!sessao) redirect("/login"); // segunda barreira, alem do proxy

  // Confere no banco se o usuario continua ativo (se foi desativado, a sessao cai na hora).
  let usuario;
  try {
    usuario = await buscarUsuario(sessao.usuario);
  } catch {
    usuario = null;
  }
  if (!usuario || !usuario.ativo) redirect("/sair");
  const nome = usuario.nome?.trim() || usuario.usuario;

  return (
    <>
      <header className="border-b border-white/10 bg-ink-900/70 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Link href="/" aria-label="Site da Vantech">
            <Image src="/logo-dark.png" alt="Vantech Engenharia" width={900} height={342} className="h-11 w-auto" />
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-300 sm:block">
              Olá, <strong className="text-white">{nome}</strong>
              <span className="ml-2 rounded-full border border-white/15 px-2 py-0.5 text-xs uppercase tracking-wider text-slate-400">{usuario.papel}</span>
            </span>
            <form action={sair}>
              <button type="submit" className="btn-ghost !px-4 !py-2 text-sm">
                Sair
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <span className="eyebrow">Painel</span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Bem-vindo, {nome}</h1>
        <p className="mt-3 max-w-2xl text-lg text-slate-300">
          Você está logado na área restrita da Vantech. Os módulos abaixo serão liberados nas
          próximas etapas.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modulos.map((m) => (
            <li
              key={m.titulo}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/80 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/10"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-sky-300 transition duration-300 group-hover:bg-brand group-hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                  <path d={m.icon} />
                </svg>
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">{m.titulo}</h2>
              <p className="mt-2 flex-1 text-base text-slate-300">{m.texto}</p>
              <span className="mt-5 inline-block self-start rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Em breve
              </span>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export default function PainelPage() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-ink-950" aria-hidden="true" />}>
      <Conteudo />
    </Suspense>
  );
}
