"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { categorias, contatoOficial, servicos, type Servico } from "@/lib/servicos";
import { fotosServicos } from "@/lib/imagens";
import Foto from "./Foto";
import { Icon } from "./Icons";

type IconName = React.ComponentProps<typeof Icon>["name"];

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

type CardProps = { s: Servico; ativo: boolean; onPick: (id: string) => void };

function CartaoDestaque({ s, ativo, onPick }: CardProps) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      aria-controls="detalhe-servico"
      onClick={() => onPick(s.id)}
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-ink-800/70 text-left shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        ativo ? "border-brand" : "border-white/10"
      }`}
    >
      <Foto
        foto={fotosServicos[s.id]}
        className="relative h-44 w-full"
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
      >
        <div className="relative grid h-44 w-full place-items-center overflow-hidden bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <Icon name={s.icon as IconName} className="relative h-16 w-16 text-sky-300/80" />
        </div>
      </Foto>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-white">{s.titulo}</h3>
        <p className="mt-2 flex-1 text-base leading-relaxed text-slate-300">{s.resumo}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
          Ver detalhes
          <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

function CartaoCompacto({ s, ativo, onPick }: CardProps) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      aria-controls="detalhe-servico"
      onClick={() => onPick(s.id)}
      className={`group flex h-full w-full items-start gap-4 rounded-xl border p-5 text-left transition hover:border-brand/60 hover:bg-ink-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
        ativo ? "border-brand bg-ink-800" : "border-white/10 bg-ink-900/60"
      }`}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/5 text-sky-300">
        <Icon name={s.icon as IconName} className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold text-white">{s.titulo}</span>
        <span className="mt-1 line-clamp-2 block text-[15px] leading-relaxed text-slate-300">
          {s.resumo}
        </span>
      </span>
      <Icon
        name="arrow"
        className="mt-1 h-5 w-5 shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-brand"
      />
    </button>
  );
}

export default function ServicosExplorer() {
  const [cat, setCat] = useState<string>("todos");
  const [selId, setSelId] = useState<string>(servicos[0].id);
  const detailRef = useRef<HTMLDivElement>(null);
  const userPicked = useRef(false);

  const lista = useMemo(
    () => (cat === "todos" ? servicos : servicos.filter((s) => s.categoria === cat)),
    [cat],
  );
  const destaques = lista.filter((s) => s.destaque);
  const compactos = lista.filter((s) => !s.destaque);

  const sel = servicos.find((s) => s.id === selId) ?? servicos[0];
  const catSel = categorias.find((c) => c.id === sel.categoria);
  const fotoSel = fotosServicos[sel.id];

  function escolher(id: string) {
    userPicked.current = true;
    setSelId(id);
  }

  // So rola ate o detalhe depois de um clique do usuario.
  useEffect(() => {
    if (!userPicked.current) return;
    detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    detailRef.current?.focus({ preventScroll: true });
  }, [selId]);

  return (
    <div>
      {/* Filtros */}
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filtrar por categoria">
        {[{ id: "todos", titulo: "Todos" }, ...categorias].map((c) => {
          const ativo = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={ativo}
              onClick={() => setCat(c.id)}
              className={`min-h-11 rounded-full border px-5 text-[15px] font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                ativo
                  ? "border-brand bg-brand text-white"
                  : "border-white/20 text-slate-200 hover:border-brand hover:text-white"
              }`}
            >
              {c.titulo}
            </button>
          );
        })}
      </div>

      {/* Servicos em destaque */}
      {destaques.length > 0 && (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destaques.map((s) => (
            <li key={s.id}>
              <CartaoDestaque s={s} ativo={s.id === sel.id} onPick={escolher} />
            </li>
          ))}
        </ul>
      )}

      {/* Demais servicos */}
      {compactos.length > 0 && (
        <ul className={`${destaques.length ? "mt-6" : "mt-10"} grid gap-4 md:grid-cols-2`}>
          {compactos.map((s) => (
            <li key={s.id}>
              <CartaoCompacto s={s} ativo={s.id === sel.id} onPick={escolher} />
            </li>
          ))}
        </ul>
      )}

      {/* Detalhe */}
      <div
        id="detalhe-servico"
        ref={detailRef}
        tabIndex={-1}
        aria-live="polite"
        className="mt-14 scroll-mt-24 rounded-3xl border border-white/10 bg-ink-800/70 p-6 outline-none sm:p-10"
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-brand">
          {catSel?.titulo}
        </p>
        <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">{sel.titulo}</h3>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">{sel.resumo}</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {fotoSel && (
              <Foto
                foto={fotoSel}
                className="relative mb-8 aspect-[16/9] w-full rounded-2xl"
                sizes="(min-width: 1024px) 560px, 100vw"
              />
            )}

            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              O que a Vantech informa
            </h4>
            <ul className="mt-4 space-y-3">
              {sel.informado.map((t) => (
                <li key={t} className="flex gap-3 text-base text-slate-100 sm:text-[17px]">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-10 text-sm font-semibold uppercase tracking-wider text-slate-400">
              Como funciona (explicação geral)
            </h4>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {sel.explicacao}
            </p>
          </div>

          <div className="space-y-8 rounded-2xl border border-white/10 bg-ink-900/60 p-6 sm:p-8">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Aplicações típicas
              </h4>
              <ul className="mt-4 space-y-3">
                {sel.aplicacoes.map((t) => (
                  <li key={t} className="flex gap-3 text-base text-slate-200">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Benefícios
              </h4>
              <ul className="mt-4 space-y-3">
                {sel.beneficios.map((t) => (
                  <li key={t} className="flex gap-3 text-base text-slate-200">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {sel.confirmar && (
          <p className="mt-10 border-l-4 border-brand bg-white/5 py-3 pl-4 pr-4 text-[15px] text-slate-300">
            O escopo e as condições deste serviço dependem da avaliação técnica de cada projeto.
          </p>
        )}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={wa(`Olá! Vim pelo site e quero um orçamento de: ${sel.titulo}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Pedir orçamento deste serviço <Icon name="arrow" />
          </a>
          <Link href="/#contato" className="btn-ghost">
            Falar com a equipe
          </Link>
        </div>
      </div>
    </div>
  );
}