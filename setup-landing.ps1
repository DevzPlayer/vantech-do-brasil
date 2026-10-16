$ErrorActionPreference = 'Stop'

function W($p, $c) {
  $full = Join-Path (Get-Location) $p
  $dir = Split-Path $full -Parent
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [System.IO.File]::WriteAllText($full, $c, (New-Object System.Text.UTF8Encoding($false)))
  Write-Host "ok  $p"
}

W 'app/globals.css' @'
@import "tailwindcss";

@theme {
  --color-ink-950: #070b14;
  --color-ink-900: #0b1220;
  --color-ink-800: #111a2e;
  --color-ink-700: #1a2540;
  --color-brand: #f59e0b;
  --color-brand-dark: #d97706;
}

html { scroll-behavior: smooth; scroll-padding-top: 4.5rem; }
body {
  @apply bg-ink-950 text-slate-300 antialiased;
  font-family: var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
}
::selection { background: #f59e0b; color: #070b14; }

.btn-primary { @apply inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-ink-950 transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950; }
.btn-ghost { @apply inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-brand hover:text-brand; }
.eyebrow { @apply inline-block rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand; }
.card { @apply rounded-2xl border border-white/10 bg-ink-800/60 p-6 transition hover:-translate-y-1 hover:border-brand/40; }
.field { @apply w-full rounded-xl border border-white/10 bg-ink-900 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-brand; }

.bg-grid {
  background-image:
    linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px);
  background-size: 48px 48px;
}

.reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
.reveal.in { opacity: 1; transform: none; }

.ring { transform-box: fill-box; transform-origin: center; animation: ring 3s ease-out infinite; opacity: 0; }
@keyframes ring { 0% { transform: scale(.4); opacity: .9; } 100% { transform: scale(3.2); opacity: 0; } }

details > summary { list-style: none; }
details > summary::-webkit-details-marker { display: none; }
details[open] .faq-plus { transform: rotate(45deg); }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; transition: none; }
  .ring { animation: none; }
}
'@

# ============ CONTEUDO (edite so este arquivo) ============
W 'lib/site.ts' @'
// >>> TROCAR: nome, contatos e números são placeholders <<<
export const site = {
  name: "Infraforte",
  legalName: "Infraforte Engenharia Ltda.",
  url: "https://infraforte.com.br",
  tagline: "Construindo a estrutura que mantém o Brasil conectado.",
  description:
    "Engenharia civil, telecomunicações e energia: aquisição de sites, torres, infraestrutura elétrica, manutenção e obras. Atendimento em todo o Brasil.",
  whatsapp: "5592999999999", // DDI + DDD + número, só dígitos
  phone: "(92) 99999-9999",
  email: "contato@infraforte.com.br",
  address: "Manaus — AM",
  hours: "Seg a Sex, 08h às 18h",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Como trabalhamos", href: "#processo" },
    { label: "Sobre", href: "#sobre" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Contato", href: "#contato" },
  ],

  stats: [
    { value: "10+", label: "anos de experiência" },
    { value: "500+", label: "sites e obras entregues" },
    { value: "18", label: "estados atendidos" },
    { value: "24h", label: "retorno do orçamento" },
  ],

  services: [
    { icon: "map", title: "Aquisição de sites", text: "Prospecção, análise e negociação de áreas estratégicas para implantação de infraestrutura." },
    { icon: "clipboard", title: "Vistorias técnicas", text: "TSSR, SCI, pré-Comar e Comar definitivo, com relatório completo e rastreável." },
    { icon: "bolt", title: "Infraestrutura elétrica", text: "Obras elétricas em alta e baixa tensão, quadros, aterramento e SPDA." },
    { icon: "tower", title: "Torres e verticalidades", text: "Construção, montagem e instalação de torres, postes e estruturas verticais." },
    { icon: "wrench", title: "Preventiva e zeladoria", text: "Manutenção programada, vistorias de auditoria e relatórios fotográficos periódicos." },
    { icon: "hardhat", title: "Construção civil", text: "Fundações, estruturas, obras e reformas, inclusive condominiais e comerciais." },
    { icon: "grid", title: "Instalações especializadas", text: "Antenas, lançamento de cabos, ajustes de azimute e adequações de rede." },
    { icon: "bolt", title: "Redes de energia", text: "Construção de estações e redes de distribuição de energia elétrica." },
  ],

  steps: [
    { title: "Diagnóstico", text: "Entendemos o escopo, visitamos o local e levantamos riscos, prazos e requisitos técnicos." },
    { title: "Projeto e planejamento", text: "Cronograma, equipe, materiais e documentação definidos antes de qualquer obra começar." },
    { title: "Execução", text: "Equipe própria, normas de segurança em dia e acompanhamento com relatório fotográfico." },
    { title: "Entrega e pós-obra", text: "Vistoria final, documentação completa e suporte para manutenção preventiva." },
  ],

  differentials: [
    { icon: "shield", title: "Segurança em primeiro lugar", text: "Equipe treinada em NR-35 e NR-10, com EPIs, procedimentos e checklists em toda operação." },
    { icon: "clock", title: "Prazo que se cumpre", text: "Planejamento realista, acompanhamento semanal e comunicação clara durante a obra." },
    { icon: "camera", title: "Transparência total", text: "Relatórios fotográficos e documentação técnica entregues a cada etapa." },
    { icon: "users", title: "Equipe qualificada", text: "Engenheiros, técnicos e encarregados com experiência real em campo." },
  ],

  culture: [
    { title: "Missão", text: "Entregar soluções de infraestrutura ágeis, seguras e de alto valor para nossos clientes." },
    { title: "Visão", text: "Ser referência nacional em infraestrutura e telecom, crescendo de forma sustentável." },
    { title: "Valores", text: "Qualidade, segurança, dinamismo e confiabilidade em tudo que fazemos." },
  ],

  regions: [
    { name: "Norte", places: "AM, PA, AP, RO, AC, RR, TO" },
    { name: "Nordeste", places: "MA, PI, CE, RN, PB, PE, BA" },
    { name: "Centro-Oeste", places: "DF, MT, MS, GO" },
    { name: "Sudeste", places: "SP, RJ, MG, ES" },
    { name: "Sul", places: "PR, SC, RS" },
  ],

  faq: [
    { q: "Vocês atendem fora do Amazonas?", a: "Sim. Atuamos em todas as regiões do Brasil, com equipes que se deslocam até o local da obra." },
    { q: "Como funciona o orçamento?", a: "Você descreve a demanda pelo formulário ou WhatsApp, fazemos o levantamento técnico e retornamos com proposta em até 24 horas úteis." },
    { q: "Vocês fazem manutenção contínua ou só obras?", a: "Os dois. Além de obras novas, temos contratos de manutenção preventiva e zeladoria com relatórios periódicos." },
    { q: "Quais documentos e certificações a equipe possui?", a: "Nossa equipe atua com treinamentos de NR-35 (altura) e NR-10 (elétrica) em dia. A documentação completa é enviada junto à proposta." },
    { q: "Posso contratar só uma etapa, como vistoria?", a: "Pode. Cada serviço pode ser contratado de forma independente ou como parte de um projeto completo." },
  ],
};
'@

W 'components/Icons.tsx' @'
const paths: Record<string, string> = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "M5 13l4 4L19 7",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3zM9 12l2 2 4-4",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  users: "M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.9M15 4.1a3.5 3.5 0 010 6.8",
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 100-7 3.5 3.5 0 000 7z",
  map: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14",
  clipboard: "M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
  tower: "M12 3v18M8 21l4-14 4 14M9.5 15h5M10.5 11h3M7.5 6a7 7 0 000 8M16.5 6a7 7 0 010 8",
  wrench: "M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4",
  hardhat: "M3 17h18M5 17a7 7 0 0114 0M12 6v5M9 17v-3M15 17v-3",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  chat: "M4 20l1.3-4A8 8 0 1112 20a8 8 0 01-3.8-1L4 20zM9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2-1.8.2z",
  plus: "M12 5v14M5 12h14",
};

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths.check} />
    </svg>
  );
}
'@

W 'components/Reveal.tsx' @'
"use client";
import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
'@

W 'components/Header.tsx' @'
"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open ? "border-b border-white/10 bg-ink-950/90 backdrop-blur" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-ink-950">
            <Icon name="tower" className="h-5 w-5" />
          </span>
          {site.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {site.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-slate-300 transition hover:text-white">
              {n.label}
            </a>
          ))}
          <a href="#contato" className="btn-primary !px-4 !py-2 text-sm">
            Orçamento
          </a>
        </nav>

        <button
          className="text-white md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-5 pb-5 pt-3 md:hidden">
          {site.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5"
            >
              {n.label}
            </a>
          ))}
          <a href="#contato" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Solicitar orçamento
          </a>
        </nav>
      )}
    </header>
  );
}
'@

W 'components/TowerArt.tsx' @'
export default function TowerArt() {
  const top = 40;
  const bottom = 470;
  const levels = [top, 100, 165, 230, 295, 360, 420, bottom];
  const hw = (y: number) => 6 + ((y - top) * 84) / (bottom - top);

  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label="Torre de telecomunicações">
      <g className="stroke-brand" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="200" cy={top} r="22" strokeWidth="1.5" className="ring" style={{ animationDelay: `${i}s` }} />
        ))}
        <line x1={200 - hw(top)} y1={top} x2={200 - hw(bottom)} y2={bottom} />
        <line x1={200 + hw(top)} y1={top} x2={200 + hw(bottom)} y2={bottom} />
        {levels.slice(1).map((y, i) => {
          const y0 = levels[i];
          return (
            <g key={y} opacity="0.9">
              <line x1={200 - hw(y)} y1={y} x2={200 + hw(y)} y2={y} />
              <line x1={200 - hw(y0)} y1={y0} x2={200 + hw(y)} y2={y} />
              <line x1={200 + hw(y0)} y1={y0} x2={200 - hw(y)} y2={y} />
            </g>
          );
        })}
        <circle cx="200" cy={top} r="5" className="fill-brand" />
        <line x1="60" y1={bottom + 8} x2="340" y2={bottom + 8} className="stroke-white/20" />
      </g>
    </svg>
  );
}
'@

W 'components/ContactForm.tsx' @'
"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icons";

const options = [...site.services.map((s) => s.title), "Outro"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = [
      `Olá! Vim pelo site da ${site.name}.`,
      `Nome: ${d.nome}`,
      `Telefone: ${d.telefone}`,
      `Serviço: ${d.servico}`,
      `Mensagem: ${d.mensagem}`,
    ].join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-ink-800/60 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-400">Nome</span>
          <input name="nome" required autoComplete="name" className="field" placeholder="Seu nome" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-400">Telefone / WhatsApp</span>
          <input name="telefone" required type="tel" autoComplete="tel" className="field" placeholder="(00) 00000-0000" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-400">Serviço de interesse</span>
        <select name="servico" className="field" defaultValue={options[0]}>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-400">Conte um pouco sobre a demanda</span>
        <textarea name="mensagem" required rows={4} className="field resize-none" placeholder="Local, prazo, tipo de obra..." />
      </label>
      <button type="submit" className="btn-primary w-full">
        Enviar pelo WhatsApp <Icon name="arrow" />
      </button>
      {sent && (
        <p className="flex items-center gap-2 text-sm text-emerald-400">
          <Icon name="check" className="h-4 w-4" /> Abrimos o WhatsApp com sua mensagem pronta. É só enviar!
        </p>
      )}
    </form>
  );
}
'@

W 'app/layout.tsx' @'
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Engenharia, Telecom e Infraestrutura`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#070b14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
'@

W 'app/page.tsx' @'
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import TowerArt from "@/components/TowerArt";
import ContactForm from "@/components/ContactForm";
import { Icon } from "@/components/Icons";

function Title({
  eyebrow,
  title,
  sub,
  center = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-slate-400">{sub}</p>}
    </div>
  );
}

const wa = (msg: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Manaus", addressRegion: "AM", addressCountry: "BR" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main>
        {/* HERO */}
        <section id="inicio" className="bg-grid relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
          <div className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-brand/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <div>
              <span className="eyebrow">Engenharia civil · Telecom · Energia</span>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                Construindo a estrutura que mantém o <span className="text-brand">Brasil conectado.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-slate-400">
                Do projeto à manutenção: torres, infraestrutura elétrica, obras civis e vistorias técnicas com equipe
                própria, segurança em primeiro lugar e prazo cumprido.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contato" className="btn-primary">
                  Solicitar orçamento <Icon name="arrow" />
                </a>
                <a href="#servicos" className="btn-ghost">
                  Conheça os serviços
                </a>
              </div>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm md:max-w-md">
              <TowerArt />
            </div>
          </div>
        </section>

        {/* NUMEROS */}
        <section className="border-y border-white/10 bg-ink-900">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 md:grid-cols-4">
            {site.stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-extrabold text-brand">{s.value}</div>
                <div className="mt-1 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SERVICOS */}
        <section id="servicos" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Title
                eyebrow="Serviços"
                title="Tudo que sua infraestrutura precisa, em um só parceiro."
                sub="Atuamos em todas as etapas: da escolha do local à manutenção contínua."
              />
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {site.services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 4) * 80}>
                  <div className="card h-full">
                    <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESSO */}
        <section id="processo" className="bg-ink-900 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Title center eyebrow="Como trabalhamos" title="Um processo claro, do primeiro contato à entrega." />
            </Reveal>
            <div className="mt-14 grid gap-6 md:grid-cols-4">
              {site.steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="relative rounded-2xl border border-white/10 bg-ink-800/60 p-6">
                    <div className="mb-4 text-5xl font-black text-brand/30">{String(i + 1).padStart(2, "0")}</div>
                    <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2">
            <Reveal>
              <Title
                eyebrow="Quem somos"
                title="Mais de uma década construindo a conectividade do país."
                sub="Somos uma empresa de engenharia civil especializada em telecomunicações e infraestrutura. Crescemos com obras de torres, redes de energia e manutenção, e hoje também atendemos obras e reformas condominiais e comerciais."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {site.culture.map((c) => (
                  <div key={c.title} className="rounded-xl border border-white/10 bg-ink-800/60 p-4">
                    <h3 className="font-semibold text-brand">{c.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{c.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {site.differentials.map((d, i) => (
                <Reveal key={d.title} delay={i * 80}>
                  <div className="card h-full">
                    <Icon name={d.icon} className="mb-3 h-7 w-7 text-brand" />
                    <h3 className="font-semibold text-white">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ATUACAO */}
        <section id="atuacao" className="bg-ink-900 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Title
                center
                eyebrow="Onde atuamos"
                title="Presença em todas as regiões do Brasil."
                sub="Equipes preparadas para se deslocar até onde a sua obra estiver."
              />
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {site.regions.map((r, i) => (
                <Reveal key={r.name} delay={i * 70}>
                  <div className="card h-full text-center">
                    <Icon name="pin" className="mx-auto mb-3 h-6 w-6 text-brand" />
                    <h3 className="font-semibold text-white">{r.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{r.places}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5">
            <Reveal>
              <Title center eyebrow="Dúvidas frequentes" title="Perguntas que sempre nos fazem." />
            </Reveal>
            <div className="mt-10 space-y-3">
              {site.faq.map((f) => (
                <details key={f.q} className="rounded-xl border border-white/10 bg-ink-800/60 px-5 py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-medium text-white">
                    {f.q}
                    <Icon name="plus" className="faq-plus h-5 w-5 shrink-0 text-brand transition" />
                  </summary>
                  <p className="mt-3 text-slate-400">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="bg-ink-900 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
            <Reveal>
              <Title
                eyebrow="Contato"
                title="Vamos conversar sobre o seu projeto?"
                sub="Conte sua demanda e retornamos com uma proposta em até 24 horas úteis."
              />
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon name="phone" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-500">Telefone / WhatsApp</div>
                    <a href={wa("Olá! Gostaria de um orçamento.")} className="font-medium text-white hover:text-brand">
                      {site.phone}
                    </a>
                    <div className="text-sm text-slate-500">{site.hours}</div>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon name="mail" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-500">E-mail</div>
                    <a href={`mailto:${site.email}`} className="font-medium text-white hover:text-brand">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Icon name="pin" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-500">Sede</div>
                    <div className="font-medium text-white">{site.address}</div>
                    <div className="text-sm text-slate-500">Atendimento em todo o Brasil</div>
                  </div>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-ink-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 md:flex-row">
          <div>
            © {new Date().getFullYear()} {site.legalName} Todos os direitos reservados.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#inicio" className="hover:text-white">Voltar ao topo</a>
          </div>
        </div>
      </footer>

      <a
        href={wa("Olá! Vim pelo site e gostaria de um orçamento.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105"
      >
        <Icon name="chat" className="h-7 w-7" />
      </a>
    </>
  );
}
'@

Write-Host ""
Write-Host "Pronto! Rode: npm run dev"