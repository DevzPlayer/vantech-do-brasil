import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";
import Foto from "@/components/Foto";
import { fotos } from "@/lib/imagens";

export const metadata: Metadata = {
  title: "Acesso restrito | Vantech",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="relative grid min-h-svh overflow-x-clip bg-ink-950 lg:grid-cols-[1.05fr_1fr]">
      {/* Lado da marca (so telas grandes) */}
      <aside className="relative isolate hidden overflow-hidden lg:block">
        {fotos.hero && (
          <Foto foto={fotos.hero} priority sizes="55vw" className="kb-ativo absolute inset-0 -z-10 opacity-50" />
        )}
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 -z-10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 opacity-90 mix-blend-multiply"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/70" />
        <div
          aria-hidden="true"
          className="orb absolute -left-20 top-1/3 -z-10 h-96 w-96 rounded-full bg-brand/20 blur-3xl"
        />

        <div className="flex h-full flex-col justify-between p-12 xl:p-16">
          <Link href="/" aria-label="Voltar ao site da Vantech">
            <Image src="/logo-dark.png" alt="Vantech Engenharia" width={900} height={342} priority className="h-16 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]" />
          </Link>

          <div className="max-w-md">
            <span className="eyebrow">Área restrita</span>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-tight tracking-tight text-white xl:text-5xl">
              Painel de <span className="texto-brand">atendimento</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Acesso exclusivo para a equipe autorizada da Vantech.
            </p>
          </div>

          <p className="text-sm text-slate-500">© Vantech Engenharia. Uso restrito.</p>
        </div>
      </aside>

      {/* Formulario */}
      <section className="relative flex flex-col justify-center px-5 py-10 sm:px-10">
        <div
          aria-hidden="true"
          className="orb pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl lg:hidden"
        />
        <div className="relative mx-auto w-full max-w-md">
          <Link href="/" className="mb-8 block lg:hidden" aria-label="Voltar ao site da Vantech">
            <Image src="/logo-dark.png" alt="Vantech Engenharia" width={900} height={342} priority className="mx-auto h-16 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.25)]" />
          </Link>

          <div className="animate-[subir_0.7s_ease-out_both] rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/80 p-6 shadow-2xl shadow-black/40 backdrop-blur sm:p-8">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/15 text-brand">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
                <path d="M6 11V8a6 6 0 1112 0v3M5 11h14v10H5zM12 15v2" />
              </svg>
            </span>
            <h2 className="mt-5 text-2xl font-bold text-white sm:text-3xl">Entrar</h2>
            <p className="mt-2 text-base text-slate-300">
              Use o usuário e a senha fornecidos pela empresa.
            </p>

            <div className="mt-7">
              <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
                <LoginForm />
              </Suspense>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-400">
            Não tem acesso? Fale com o responsável pela Vantech.
          </p>
          <p className="mt-3 text-center">
            <Link href="/" className="link-anim text-sm font-semibold text-slate-300 hover:text-white">
              ← Voltar ao site
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
