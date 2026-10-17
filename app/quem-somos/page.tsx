import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import ChatWidget from "@/components/ChatWidget";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";
import { fotos, fotosServicos, type FotoInfo } from "@/lib/imagens";
import { servicos, regioes, contatoOficial } from "@/lib/servicos";

type IconName = React.ComponentProps<typeof Icon>["name"];

export const metadata: Metadata = {
  title: "Quem somos | Vantech Engenharia",
  description:
    "A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de torres de telecomunicações, redes de energia e obras.",
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ------------------------------------------------------------------
   TEXTOS DA PAGINA. Tudo que aparece aqui pode ser editado nesta area.
   >>> CONFIRMAR com o portfolio da empresa antes de publicar. <<<
   Nao ha numeros (anos, obras, estados) de proposito: so entram dados confirmados.
------------------------------------------------------------------- */
const intro = {
  titulo: "Engenharia que sustenta a infraestrutura",
  paragrafos: [
    "A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de torres de telecomunicações. Também atua em redes de energia e obras.",
    "Ela não é uma operadora: trabalha na estrutura por trás das redes, apoiando operadoras, empresas de torres e fornecedores de tecnologia que precisam implantar, ampliar ou manter seus sites.",
    "Do local escolhido à manutenção, a equipe acompanha cada etapa do projeto, com documentação e relatório fotográfico.",
  ],
};

const destaques = [
  "Engenharia civil com foco em torres de telecomunicações",
  "Atuação também em redes de energia e obras",
  "Presença em todas as regiões do país",
];

const pilares: { icon: IconName; titulo: string; texto: string }[] = [
  {
    icon: "tower",
    titulo: "Telecomunicações",
    texto:
      "Torres, antenas, cabeamento e a infraestrutura que mantém as redes de comunicação funcionando.",
  },
  {
    icon: "bolt",
    titulo: "Energia",
    texto:
      "Instalações e manutenção elétrica de média e baixa tensão, com laudos de SPDA.",
  },
  {
    icon: "hardhat",
    titulo: "Infraestrutura",
    texto:
      "Implantação de sites, vias de acesso, reforços e estruturas metálicas, da obra à manutenção.",
  },
];

// Missao, visao e valores: texto generico. CONFIRMAR com a empresa.
const valores = [
  {
    icon: "shield" as IconName,
    titulo: "Segurança",
    texto: "Trabalho em altura e elétrico exige procedimento, equipamento e equipe preparada.",
  },
  {
    icon: "clock" as IconName,
    titulo: "Compromisso com o prazo",
    texto: "Planejamento antes da obra e comunicação clara durante a execução.",
  },
  {
    icon: "camera" as IconName,
    titulo: "Transparência",
    texto: "Relatório fotográfico e documentação técnica a cada etapa.",
  },
  {
    icon: "users" as IconName,
    titulo: "Equipe qualificada",
    texto: "Profissionais com experiência real em campo, do projeto à manutenção.",
  },
];

const galeria = [
  fotos.processo,
  fotos.contato,
  fotos.hero,
  fotosServicos["reforcos"],
].filter((f): f is NonNullable<FotoInfo> => Boolean(f));

function Titulo({
  eyebrow,
  children,
  sub,
  centro = false,
}: {
  eyebrow: string;
  children: React.ReactNode;
  sub?: string;
  centro?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${centro ? "mx-auto text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
        {children}
      </h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-slate-300">{sub}</p>}
    </div>
  );
}

export default function QuemSomosPage() {
  const fotoHero = fotos.processo ?? fotos.hero;

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-ink-950 pb-20 pt-32 md:pb-28 md:pt-44">
          {fotoHero && (
            <Foto
              foto={fotoHero}
              priority
              sizes="100vw"
              className="kb-ativo absolute inset-0 -z-10 opacity-45"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40"
          />
          <div
            aria-hidden="true"
            className="orb absolute -right-24 top-10 -z-10 h-96 w-96 rounded-full bg-brand/15 blur-3xl"
          />

          <div className="mx-auto max-w-6xl px-5">
            <nav aria-label="Você está em" className="animate-[subir_0.7s_ease-out_both] text-sm text-slate-400">
              <Link href="/" className="link-anim hover:text-white">Início</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-slate-200">Quem somos</span>
            </nav>
            <span className="eyebrow mt-6 animate-[subir_0.8s_0.05s_ease-out_both]">Quem somos</span>
            <h1 className="mt-5 max-w-3xl animate-[subir_0.8s_0.15s_ease-out_both] text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Construímos a estrutura que mantém o Brasil <span className="texto-brand">conectado</span>
            </h1>
            <p className="mt-6 max-w-2xl animate-[subir_0.8s_0.25s_ease-out_both] text-lg leading-relaxed text-slate-200 sm:text-xl">
              Engenharia civil para torres de telecomunicações, redes de energia e obras, em todas as
              regiões do país.
            </p>
            <div className="mt-9 flex animate-[subir_0.8s_0.35s_ease-out_both] flex-col gap-3 sm:flex-row">
              <Link href="/servicos" className="btn-primary">
                Ver serviços <Icon name="arrow" />
              </Link>
              <a
                href={wa("Olá! Vim pelo site e quero falar sobre um projeto.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost bg-ink-950/30 backdrop-blur"
              >
                Falar com a equipe
              </a>
            </div>
          </div>
        </section>

        {/* APRESENTACAO */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left">
              <Titulo eyebrow="A empresa">{intro.titulo}</Titulo>
              <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-slate-300">
                {intro.paragrafos.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <ul className="mt-8 space-y-3">
                {destaques.map((d) => (
                  <li
                    key={d}
                    className="group flex items-start gap-3 text-base text-slate-200 transition hover:translate-x-1.5 hover:text-white"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand transition group-hover:scale-150"
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/40 via-transparent to-accent/40 blur-xl"
                />
                {galeria[1] ? (
                  <Foto
                    foto={galeria[1]}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="zoom-foto relative aspect-[4/3] w-full rounded-2xl border border-white/10"
                  />
                ) : (
                  <div className="bg-grid relative grid aspect-[4/3] w-full place-items-center rounded-2xl border border-white/10 bg-ink-800/60">
                    <Icon name="tower" className="h-20 w-20 text-sky-300/70" />
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* PILARES */}
        <section className="relative overflow-hidden border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Onde atuamos" centro>
                Três frentes, uma mesma base de engenharia
              </Titulo>
            </Reveal>
            <div className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-3">
              {pilares.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 100} className="h-full">
                  <div className="group h-full rounded-2xl border border-white/10 bg-ink-900/80 p-8 transition duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-ink-800 hover:shadow-2xl hover:shadow-accent/20">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/20 text-sky-300 transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                      <Icon name={p.icon} className="h-8 w-8" />
                    </span>
                    <h3 className="mt-7 text-2xl font-bold text-white">{p.titulo}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* O QUE FAZEMOS (resumo dos servicos) */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo
                eyebrow="O que fazemos"
                sub="Do local escolhido à manutenção, cada etapa do projeto tem uma equipe e um serviço."
              >
                Serviços que a Vantech executa
              </Titulo>
            </Reveal>
            <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {servicos.map((s, i) => (
                <li key={s.id} className="h-full">
                  <Reveal delay={(i % 3) * 70} className="h-full">
                    <Link
                      href="/servicos#servicos"
                      className="group flex h-full items-center gap-4 rounded-xl border border-white/10 bg-ink-800/40 p-4 transition duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-ink-800 hover:shadow-lg hover:shadow-brand/10"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/5 text-sky-300 transition duration-300 group-hover:bg-brand group-hover:text-white">
                        <Icon name={s.icon as IconName} className="h-5 w-5" />
                      </span>
                      <span className="flex-1 text-base font-semibold leading-snug text-white">
                        {s.titulo}
                      </span>
                      <Icon
                        name="arrow"
                        className="h-4 w-4 shrink-0 text-slate-500 transition duration-300 group-hover:translate-x-1.5 group-hover:text-brand"
                      />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* VALORES */}
        <section className="relative overflow-hidden border-y border-white/10 bg-[#071634] py-20 md:py-28">
          {fotos.contato && (
            <Foto foto={fotos.contato} sizes="100vw" className="absolute inset-0 opacity-10" />
          )}
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Como trabalhamos" centro>
                O que guia o nosso trabalho
              </Titulo>
            </Reveal>
            <div className="mt-12 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {valores.map((v, i) => (
                <Reveal key={v.titulo} delay={i * 80} variant="zoom" className="h-full">
                  <div className="group h-full rounded-2xl border border-white/10 bg-ink-950/50 p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-brand/50">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/15 text-brand transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                      <Icon name={v.icon} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-white">{v.titulo}</h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-300">{v.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* PASSOS */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Do diagnóstico à entrega">Como um projeto acontece</Titulo>
            </Reveal>
            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-5 top-2 w-px bg-white/15 md:bottom-auto md:left-5 md:right-5 md:top-5 md:h-px md:w-auto"
              />
              {site.steps.map((s, i) => (
                <li key={s.title} className="group relative pl-16 md:pl-0 md:pt-16">
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white ring-8 ring-ink-950 transition duration-300 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-brand/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold text-white transition group-hover:text-brand">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* GALERIA */}
        {galeria.length >= 3 && (
          <section className="pb-20 md:pb-28">
            <div className="mx-auto max-w-6xl px-5">
              <Reveal>
                <Titulo eyebrow="Em campo" sub="Imagens ilustrativas de obras e instalações.">
                  Nosso trabalho em imagens
                </Titulo>
              </Reveal>
              <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[14rem] md:grid-cols-4 [grid-auto-flow:dense]">
                {galeria.slice(0, 4).map((f, i) => (
                  <li
                    key={f.src}
                    className={`h-full ${
                      i === 0 ? "md:col-span-2 md:row-span-2" : i === 3 ? "md:col-span-2" : ""
                    }`}
                  >
                    <Reveal variant="zoom" delay={i * 80} className="h-full">
                      <Foto
                        foto={f}
                        sizes="(min-width: 768px) 25vw, 50vw"
                        className="zoom-foto relative h-full w-full rounded-xl border border-white/10"
                      />
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ATUACAO */}
        <section className="border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Titulo
                eyebrow="Onde atuamos"
                sub="Localidades informadas pela empresa. A disponibilidade depende do projeto; para outras cidades, fale com a equipe."
              >
                Presença em todas as regiões
              </Titulo>
            </Reveal>
            <Reveal delay={100}>
              <dl className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-ink-800/40">
                {regioes.map((r) => (
                  <div
                    key={r.nome}
                    className="grid gap-2 p-5 transition duration-300 hover:bg-white/5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6"
                  >
                    <dt className="border-l-2 border-brand pl-3 text-lg font-bold text-white">
                      {r.nome}
                    </dt>
                    <dd className="text-base leading-relaxed text-slate-300">{r.locais}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* CHAMADA */}
        <section className="relative overflow-hidden py-20 md:py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-800/80 to-ink-900"
          />
          <div
            aria-hidden="true"
            className="orb absolute -right-10 -top-16 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
          />
          <Reveal className="relative mx-auto max-w-6xl px-5">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Vamos conversar sobre o seu <span className="texto-brand">projeto</span>?
                </h2>
                <p className="mt-4 text-lg text-slate-200">
                  Conte o que você precisa e a equipe da Vantech avalia o melhor caminho.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a
                  href={wa("Olá! Vim pelo site e quero um orçamento.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-8 !py-4 text-lg"
                >
                  Chamar no WhatsApp <Icon name="arrow" />
                </a>
                <Link href="/#contato" className="btn-ghost !px-8 !py-4 text-lg">
                  Enviar mensagem
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
      <ChatWidget />
    </>
  );
}
