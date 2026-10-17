"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import { entrar, type Estado } from "@/app/login/actions";

const base =
  "w-full rounded-xl border border-white/10 bg-ink-900 py-3.5 text-base text-white placeholder-slate-500 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";

export default function LoginForm() {
  const params = useSearchParams();
  const proximo = params.get("proximo") ?? "";
  const [estado, acao, enviando] = useActionState<Estado, FormData>(entrar, null);
  const [ver, setVer] = useState(false);

  return (
    <form action={acao} className="space-y-5" noValidate>
      <input type="hidden" name="proximo" value={proximo} />

      <div>
        <label htmlFor="usuario" className="mb-2 block text-sm font-semibold text-slate-200">
          Usuário
        </label>
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          >
            <path d="M20 21v-1a5 5 0 00-5-5H9a5 5 0 00-5 5v1M12 11a4 4 0 100-8 4 4 0 000 8z" />
          </svg>
          <input
            id="usuario"
            name="usuario"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
            placeholder="seu.usuario"
            aria-invalid={Boolean(estado?.erro)}
            aria-describedby={estado?.erro ? "erro-login" : undefined}
            className={`${base} pl-12 pr-4`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="senha" className="mb-2 block text-sm font-semibold text-slate-200">
          Senha
        </label>
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          >
            <path d="M6 11V8a6 6 0 1112 0v3M5 11h14v10H5zM12 15v2" />
          </svg>
          <input
            id="senha"
            name="senha"
            type={ver ? "text" : "password"}
            autoComplete="current-password"
            required
            placeholder="••••••••••"
            aria-invalid={Boolean(estado?.erro)}
            aria-describedby={estado?.erro ? "erro-login" : undefined}
            className={`${base} pl-12 pr-14`}
          />
          <button
            type="button"
            onClick={() => setVer((v) => !v)}
            aria-label={ver ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={ver}
            className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              {ver ? (
                <path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.2 3.7M6.6 6.7A17 17 0 002 12s4 7 10 7a9.7 9.7 0 004.1-.9M9.9 9.9a3 3 0 004.2 4.2" />
              ) : (
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="erro-login" role="alert" aria-live="assertive" className="min-h-6">
        {estado?.erro && (
          <p className="flex animate-[subir_0.3s_ease-out_both] items-start gap-2 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2.5 text-sm text-red-200">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <path d="M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
            </svg>
            {estado.erro}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="btn-primary w-full !py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-70"
      >
        {enviando ? (
          <>
            <span
              className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
            Entrando...
          </>
        ) : (
          "Entrar"
        )}
      </button>
    </form>
  );
}
