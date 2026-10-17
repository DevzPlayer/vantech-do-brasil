"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Foto from "@/components/Foto";
import TowerArt from "@/components/TowerArt";
import { Icon } from "@/components/Icons";
import { fotos, fotosServicos, type FotoInfo } from "@/lib/imagens";
import { contatoOficial } from "@/lib/servicos";

type Legenda = { tag: string; titulo: string; texto: string };

// Cada foto tem uma legenda. Para trocar a ordem ou os textos, edite esta lista.
// "chave" = foto em lib/imagens.ts: "hero", "processo", "contato" ou o id de um servico.
const LISTA: { chave: string; legenda: Legenda }[] = [
  {
    chave: "hero",
    legenda: {
      tag: "Telecomunicações",
      titulo: "Infraestrutura para as redes de comunicação",
      texto: "Torres, estruturas e sites prontos para receber os equipamentos.",
    },
  },
  {
    chave: "implantacao-new-sites",
    legenda: {
      tag: "Implantação",
      titulo: "New sites e sites compartilhados",
      texto: "Do terreno à estrutura pronta, com acesso e energia.",
    },
  },
  {
    chave: "reforcos",
    legenda: {
      tag: "Estruturas",
      titulo: "Reforço, montagem e alteamento",
      texto: "Estruturas metálicas preparadas para a carga que vão receber.",
    },
  },
  {
    chave: "implantacao-sites-compartilhados",
    legenda: {
      tag: "Compartilhamento",
      titulo: "Espaço para mais de uma operadora",
      texto: "Sites planejados para receber mais de um usuário.",
    },
  },
  {
    chave: "vistoria-tecnica",
    legenda: {
      tag: "Vistorias e laudos",
      titulo: "Vistoria técnica e laudos de SPDA",
      texto: "Levantamento do local e proteção contra descargas atmosféricas.",
    },
  },
  {
    chave: "manutencao",
    legenda: {
      tag: "Manutenção",
      titulo: "Preventiva, corretiva e zeladoria",
      texto: "Rotina programada para manter cada site em operação.",
    },
  },
  {
    chave: "processo",
    legenda: {
      tag: "Em campo",
      titulo: "Equipe técnica e acompanhamento",
      texto: "Execução com relatório fotográfico em cada etapa.",
    },
  },
  {
    chave: "contato",
    legenda: {
      tag: "Todo o Brasil",
      titulo: "Atuação em todas as regiões",
      texto: "Equipes que se deslocam até o local do projeto.",
    },
  },
];

const INTERVALO = 6500; // tempo de cada foto (ms)

function foto(chave: string): FotoInfo | undefined {
  if (chave === "hero" || chave === "processo" || chave === "contato") return fotos[chave];
  return fotosServicos[chave];
}

// So entram fotos que existem e que nao se repetem.
const vistos = new Set<string>();
const SLIDES = LISTA.map((x) => ({ ...x, foto: foto(x.chave) }))
  .filter((x): x is { chave: string; legenda: Legenda; foto: NonNullable<FotoInfo> } => {
    if (!x.foto || vistos.has(x.foto.src)) return false;
    vistos.add(x.foto.src);
    return true;
  })
  .slice(0, 7);

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

export default function ServicosHero() {
  const total = SLIDES.length;
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [reduzir, setReduzir] = useState(false);
  const toqueX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduzir(mq.matches);
    const f = () => setReduzir(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);

  const ir = useCallback(
    (i: number) => setAtual((i + total) % total),
    [total],
  );

  // A troca automatica e comandada pela barra de progresso (onAnimationEnd),
  // entao pausar o mouse por cima congela barra e troca juntas.

  const legenda = SLIDES[atual]?.legenda;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Fotos dos serviços da Vantech"
      className="relative isolate overflow-hidden bg-ink-950"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onTouchStart={(e) => {
        toqueX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return;
        const dx = e.changedTouches[0].clientX - toqueX.current;
        if (Math.abs(dx) > 50) ir(atual + (dx < 0 ? 1 : -1));
        toqueX.current = null;
      }}
    >
      <div className="relative min-h-[640px] h-[92svh] max-h-[860px]">
        {/* FOTOS: uma por cima da outra, trocando com fade */}
        {total > 0 ? (
          SLIDES.map((s, i) => (
            <div
              key={s.foto.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}`}
              aria-hidden={i !== atual}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                i === atual ? "z-[1] opacity-100" : "z-0 opacity-0"
              }`}
            >
              <Foto
                foto={s.foto}
                priority={i === 0}
                sizes="100vw"
                className={`absolute inset-0 ${i === atual && !reduzir ? "kb-ativo" : ""}`}
              />
            </div>
          ))
        ) : (
          <div className="bg-grid absolute inset-0 opacity-60">
            <div className="absolute right-[8%] top-1/2 hidden aspect-[4/5] w-72 -translate-y-1/2 lg:block">
              <TowerArt />
            </div>
          </div>
        )}

        {/* Degrades: escurecem a esquerda (texto) e a base (controles) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-r from-ink-950/95 via-ink-950/65 to-ink-950/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] bg-gradient-to-t from-ink-950 via-ink-950/20 to-ink-950/50"
        />
        <div
          aria-hidden="true"
          className="orb absolute -top-32 right-0 z-[2] h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-3xl"
        />

        {/* TEXTO */}
        <div className="relative z-[3] mx-auto flex h-full max-w-6xl flex-col justify-center px-5 pb-40 pt-28 md:pb-36">
          <span className="eyebrow self-start animate-[subir_0.8s_ease-out_both]">Serviços</span>
          <h1 className="mt-5 max-w-3xl animate-[subir_0.8s_0.1s_ease-out_both] text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Soluções em{" "}
            <span className="texto-brand">telecomunicações, energia e infraestrutura</span>
          </h1>
          <p className="mt-6 max-w-xl animate-[subir_0.8s_0.2s_ease-out_both] text-lg leading-relaxed text-slate-200 sm:text-xl">
            Do local escolhido à manutenção: veja o que a Vantech faz em cada etapa de um projeto e
            como cada serviço funciona.
          </p>
          <div className="mt-9 flex animate-[subir_0.8s_0.3s_ease-out_both] flex-col gap-3 sm:flex-row">
            <a href="#servicos" className="btn-primary">
              Conhecer os serviços <Icon name="arrow" />
            </a>
            <a
              href={wa("Olá! Vim pelo site e quero falar sobre um projeto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost bg-ink-950/30 backdrop-blur"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>

        {/* LEGENDA da foto atual (canto direito, so em telas grandes) */}
        {legenda && (
          <div className="absolute bottom-28 right-5 z-[3] hidden w-80 lg:block xl:right-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
            <div
              key={atual}
              className="animate-[subir_0.7s_ease-out_both] rounded-2xl border border-white/15 bg-ink-950/55 p-5 shadow-2xl shadow-black/40 backdrop-blur-md"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-brand">
                {legenda.tag}
              </span>
              <p className="mt-2 text-lg font-bold leading-snug text-white">{legenda.titulo}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-300">{legenda.texto}</p>
            </div>
          </div>
        )}

        {/* CONTROLES */}
        {total > 1 && (
          <div className="absolute inset-x-0 bottom-7 z-[4]">
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-5">
              <button
                type="button"
                onClick={() => ir(atual - 1)}
                aria-label="Foto anterior"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-ink-950/40 text-white backdrop-blur transition duration-300 hover:scale-110 hover:border-brand hover:bg-brand"
              >
                <Icon name="arrow" className="h-5 w-5 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => ir(atual + 1)}
                aria-label="Próxima foto"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-ink-950/40 text-white backdrop-blur transition duration-300 hover:scale-110 hover:border-brand hover:bg-brand"
              >
                <Icon name="arrow" className="h-5 w-5" />
              </button>

              {/* barras de progresso: clicar vai para a foto */}
              <div className="flex flex-1 items-center gap-2" role="group" aria-label="Escolher foto">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.foto.src}
                    type="button"
                    onClick={() => ir(i)}
                    aria-label={`Foto ${i + 1}: ${s.legenda.tag}`}
                    aria-current={i === atual}
                    className="group relative h-6 flex-1 max-w-20"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/25 transition-all group-hover:h-1.5">
                      <span
                        key={`${i}-${atual}`}
                        onAnimationEnd={i === atual && !reduzir ? () => ir(atual + 1) : undefined}
                        className={`block h-full rounded-full bg-brand ${
                          i < atual ? "w-full" : i === atual && !reduzir ? "barra" : i === atual ? "w-full" : "w-0"
                        }`}
                        style={
                          i === atual && !reduzir
                            ? {
                                animationDuration: `${INTERVALO}ms`,
                                animationPlayState: pausado ? "paused" : "running",
                              }
                            : undefined
                        }
                      />
                    </span>
                  </button>
                ))}
              </div>

              <span className="hidden text-sm font-semibold tabular-nums text-white/80 sm:block">
                {String(atual + 1).padStart(2, "0")}
                <span className="text-white/40"> / {String(total).padStart(2, "0")}</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Etiqueta de foto ilustrativa */}
      {SLIDES[atual]?.foto.ilustrativa && (
        <span className="absolute bottom-1 right-3 z-[4] text-[11px] text-white/50">
          Imagens ilustrativas
        </span>
      )}
    </section>
  );
}
