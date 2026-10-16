"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Foto from "@/components/Foto";
import { Icon } from "@/components/Icons";
import { fotos, fotosServicos, type FotoInfo } from "@/lib/imagens";
import { contatoOficial } from "@/lib/servicos";

type Slide = {
  titulo: string;
  texto: string;
  foto: FotoInfo | undefined;
  cta: { label: string; href: string };
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

// Para trocar os banners, edite esta lista (título, texto, foto e botão de cada um).
const slides: Slide[] = [
  {
    titulo: "Soluções em telecomunicações, energia e infraestrutura",
    texto: "Da implantação à manutenção: a Vantech cuida de cada etapa da infraestrutura dos sites.",
    foto: fotos.hero,
    cta: { label: "Conhecer os serviços", href: "/servicos" },
  },
  {
    titulo: "Implantação de new sites e sites compartilhados",
    texto: "Construção de sites do terreno à estrutura pronta para receber os equipamentos.",
    foto: fotosServicos["implantacao-new-sites"],
    cta: { label: "Ver implantação", href: "/servicos#servicos" },
  },
  {
    titulo: "Manutenção preventiva, corretiva e zeladoria",
    texto: "Rotina programada e atendimento a falhas para manter os sites em operação.",
    foto: fotosServicos["manutencao"],
    cta: { label: "Ver manutenção", href: "/servicos#servicos" },
  },
  {
    titulo: "Vistoria técnica e laudos de SPDA",
    texto: "Levantamento do local e laudos de proteção contra descargas atmosféricas.",
    foto: fotosServicos["vistoria-tecnica"],
    cta: { label: "Ver vistorias", href: "/servicos#servicos" },
  },
  {
    titulo: "Empresas que contam com a Vantech",
    texto: "Operadoras, empresas de torres e fornecedores de tecnologia em todo o país.",
    foto: fotos.processo,
    cta: { label: "Ver clientes", href: "/clientes" },
  },
];

const INTERVALO = 6000; // tempo de cada banner, em milissegundos

export default function HeroSlider() {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [reduzir, setReduzir] = useState(false);

  // Respeita quem pediu menos animação no sistema: nesse caso não troca sozinho.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduzir(mq.matches);
    const onChange = () => setReduzir(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const ir = useCallback((i: number) => {
    setAtual((i + slides.length) % slides.length);
  }, []);

  // Troca automática. O "atual" na lista reinicia o tempo quando a pessoa navega à mão.
  useEffect(() => {
    if (pausado || reduzir) return;
    const t = setInterval(() => setAtual((a) => (a + 1) % slides.length), INTERVALO);
    return () => clearInterval(t);
  }, [pausado, reduzir, atual]);

  return (
    <section
      id="inicio"
      aria-roledescription="carousel"
      aria-label="Destaques da Vantech"
      className="relative overflow-hidden bg-ink-950"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocusCapture={() => setPausado(true)}
      onBlurCapture={() => setPausado(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${atual * 100}%)` }}
      >
        {slides.map((s, i) => {
          const Titulo = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.titulo}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${slides.length}`}
              inert={i !== atual}
              className="relative h-[88svh] min-h-[560px] w-full shrink-0 lg:h-[92vh]"
            >
              {s.foto && (
                <Foto
                  foto={s.foto}
                  priority={i === 0}
                  sizes="100vw"
                  className="absolute inset-0"
                />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/70 to-ink-950/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="relative mx-auto flex h-full max-w-6xl items-center px-5 pb-24 pt-20">
                <div className="max-w-2xl">
                  <Titulo className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                    {s.titulo}
                  </Titulo>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 sm:text-xl">
                    {s.texto}
                  </p>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <Link href={s.cta.href} className="btn-primary">
                      {s.cta.label} <Icon name="arrow" />
                    </Link>
                    <a
                      href={wa("Olá! Vim pelo site e quero falar sobre um projeto.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      Falar com a equipe
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controles: setas e indicadores */}
      <div className="absolute inset-x-0 bottom-7 z-10">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-5">
          <button
            type="button"
            onClick={() => ir(atual - 1)}
            aria-label="Banner anterior"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-ink-950/40 text-white backdrop-blur transition hover:bg-white/10"
          >
            <Icon name="arrow" className="h-5 w-5 rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => ir(atual + 1)}
            aria-label="Próximo banner"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-ink-950/40 text-white backdrop-blur transition hover:bg-white/10"
          >
            <Icon name="arrow" className="h-5 w-5" />
          </button>

          <div className="ml-2 flex items-center gap-2" role="group" aria-label="Escolher banner">
            {slides.map((s, i) => (
              <button
                key={s.titulo}
                type="button"
                onClick={() => ir(i)}
                aria-label={`Ir para o banner ${i + 1}`}
                aria-current={i === atual ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  i === atual ? "w-8 bg-brand" : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}