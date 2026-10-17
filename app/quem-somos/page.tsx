import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import ChatWidget from "@/components/ChatWidget";
import EscopoTecnico from "@/components/EscopoTecnico";
import { Icon } from "@/components/Icons";
import { fotos, fotosServicos, type FotoInfo } from "@/lib/imagens";
import { contatoOficial } from "@/lib/servicos";
import { clientes } from "@/lib/clientes";

export const metadata: Metadata = {
  title: "Quem somos | Vantech Engenharia",
  description:
    "A Vantech do Brasil atua desde 2007 em construção e obras civis e na manutenção preventiva e corretiva de torres de telecomunicação.",
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

/* Textos conforme o portfolio da empresa (2024, rev. 02). */
const numeros = [
  { valor: "2007", rotulo: "no mercado desde" },
  { valor: "Todos", rotulo: "os estados do Brasil com técnicos" },
  { valor: "10", rotulo: "bases principais pelo país" },
];

const identidade = [
  {
    icon: "target",
    titulo: "Missão",
    texto:
      "Ser uma empresa ágil, competitiva e inovadora em seus segmentos de mercado, fornecendo soluções adequadas e de alto valor agregado aos clientes, através de pessoas comprometidas e focadas no atendimento aos requisitos.",
  },
  {
    icon: "eye",
    titulo: "Visão",
    texto:
      "Ser reconhecida como uma das melhores empresas de soluções em infraestrutura, aprimorar o nível de excelência e expandir para novas áreas, de forma lucrativa, contínua e duradoura.",
  },
  {
    icon: "star",
    titulo: "Valores",
    texto: "Qualidade, dinamismo e confiabilidade em todas as ações.",
  },
];

const basesPrincipais = [
  "Belém (PA)",
  "Macapá (AP)",
  "Manaus (AM)",
  "Porto Velho (RO)",
  "Recife (PE)",
  "Salvador (BA)",
  "Goiânia (GO)",
  "São Paulo (SP)",
  "Curitiba (PR)",
  "Florianópolis (SC)",
];
const regioesAtuacao = ["Norte", "Nordeste", "Centro-Oeste", "Sudeste", "Sul"];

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
      <h2 className="mt-4 text-balance break-words text-[1.75rem] font-bold leading-tight text-white sm:mt-5 sm:text-4xl lg:text-[2.6rem]">
        {children}
      </h2>
      {sub && <p className="mt-4 text-base leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">{sub}</p>}
    </div>
  );
}

export default function QuemSomosPage() {
  const fotoHero = fotos.processo ?? fotos.hero;

  return (
    <>
      <Header />

      <main className="overflow-x-clip">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-ink-950 pb-16 pt-28 sm:pb-20 sm:pt-32 md:pb-28 md:pt-44">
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
            <nav
              aria-label="Você está em"
              className="animate-[subir_0.7s_ease-out_both] text-sm text-slate-400"
            >
              <Link href="/" className="link-anim hover:text-white">Início</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-slate-200">Quem somos</span>
            </nav>
            <span className="eyebrow mt-6 animate-[subir_0.8s_0.05s_ease-out_both]">
              Desde 2007
            </span>
            <h1 className="mt-5 max-w-3xl animate-[subir_0.8s_0.15s_ease-out_both] text-balance break-words text-[2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              Construindo a estrutura que mantém o Brasil{" "}
              <span className="texto-brand">conectado</span>
            </h1>
            <p className="mt-5 max-w-2xl animate-[subir_0.8s_0.25s_ease-out_both] text-base leading-relaxed text-slate-200 sm:mt-6 sm:text-lg md:text-xl">
              Construção e obras civis, manutenção preventiva e corretiva de torres de
              telecomunicação, e agora também obras e reformas condominiais.
            </p>
            <div className="mt-8 flex animate-[subir_0.8s_0.35s_ease-out_both] flex-col gap-3 sm:mt-9 sm:flex-row">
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

        {/* APRESENTACAO + NUMEROS */}
        <section className="relative overflow-hidden py-14 sm:py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left">
              <Titulo eyebrow="Quem somos">Engenharia que sustenta a infraestrutura</Titulo>
              <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg">
                <p>
                  A Vantech do Brasil atua no mercado desde 2007 e é uma empresa especializada no
                  ramo de Construção e Obras Civis, além de Manutenções Preventivas e Corretivas
                  de Torres de Telecomunicação.
                </p>
                <p>
                  Agora, a empresa atua também em Obras e Reformas Condominiais, levando para esse
                  segmento a experiência de campo acumulada em obras de infraestrutura.
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="grid gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1 xl:grid-cols-3">
                {numeros.map((n) => (
                  <div
                    key={n.rotulo}
                    className="group rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/80 flex items-center gap-5 p-5 text-left transition duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/15 sm:block sm:p-6 sm:text-center lg:flex lg:text-left xl:block xl:text-center"
                  >
                    <p className="texto-brand w-28 shrink-0 text-4xl font-extrabold tracking-tight transition duration-300 group-hover:scale-110 sm:w-auto xl:text-5xl">
                      {n.valor}
                    </p>
                    <p className="text-sm font-medium leading-snug text-slate-300 sm:mt-2 lg:mt-0 xl:mt-2">{n.rotulo}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* MISSAO / VISAO / VALORES */}
        <section className="relative overflow-hidden border-y border-white/10 bg-ink-900/60 py-14 sm:py-20 md:py-28">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Sobre a empresa" centro>
                Missão, visão e valores
              </Titulo>
            </Reveal>
            <div className="mt-10 grid auto-rows-fr gap-4 sm:mt-12 sm:gap-5 lg:grid-cols-3">
              {identidade.map((x, i) => (
                <Reveal key={x.titulo} delay={i * 100} className="h-full">
                  <div className="group h-full rounded-2xl border border-white/10 bg-ink-900/80 p-6 transition duration-300 hover:-translate-y-2 hover:border-accent/60 sm:p-8 hover:bg-ink-800 hover:shadow-2xl hover:shadow-accent/20">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/20 text-sky-300 transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                      <Icon name={x.icon} className="h-8 w-8" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-white sm:mt-7 sm:text-2xl">{x.titulo}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{x.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ESCOPO TECNICO */}
        <section className="py-14 sm:py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo
                eyebrow="Escopo técnico"
                sub="Escolha uma área para ver o que a Vantech executa em cada etapa."
              >
                O que a Vantech faz em campo
              </Titulo>
            </Reveal>
            <Reveal className="mt-12">
              <EscopoTecnico />
            </Reveal>
          </div>
        </section>

        {/* ATUACAO */}
        <section className="relative overflow-hidden border-y border-white/10 bg-[#071634] py-14 sm:py-20 md:py-28">
          {fotos.contato && (
            <Foto foto={fotos.contato} sizes="100vw" className="absolute inset-0 opacity-10" />
          )}
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal variant="left">
              <Titulo
                eyebrow="Atuação"
                sub="A empresa possui técnicos em todos os estados do Brasil, com bases principais em dez capitais e bases secundárias nas demais."
              >
                Presença em todas as regiões
              </Titulo>
              <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-2.5" aria-label="Regiões">
                {regioesAtuacao.map((r) => (
                  <li
                    key={r}
                    className="rounded-full border border-white/15 bg-ink-950/40 px-3.5 py-2 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 sm:px-4 sm:text-[15px] hover:border-brand hover:text-brand"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="right" delay={100}>
              <div className="rounded-2xl border border-white/10 bg-ink-950/50 p-5 backdrop-blur sm:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-brand">
                  Bases principais
                </h3>
                <ul className="mt-5 grid gap-3 min-[420px]:grid-cols-2">
                  {basesPrincipais.map((b) => (
                    <li
                      key={b}
                      className="group flex items-center gap-3 text-base text-slate-100 transition hover:translate-x-1.5 hover:text-white"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand transition group-hover:bg-brand group-hover:text-white">
                        <Icon name="pin" className="h-4 w-4" />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-white/10 pt-5 text-base text-slate-300">
                  <span className="font-semibold text-white">Bases secundárias:</span> demais
                  capitais.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CLIENTES */}
        <section className="py-14 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Clientes" centro>
                Prestamos serviços para
              </Titulo>
            </Reveal>
          </div>
          <div className="marquee mt-10 sm:mt-12">
            <ul className="marquee-track" aria-label="Logos de clientes">
              {[...clientes, ...clientes].map((c, i) => (
                <li
                  key={`${c.nome}-${i}`}
                  aria-hidden={i >= clientes.length ? true : undefined}
                  className="logo-card flex h-24 w-44 shrink-0 items-center justify-center rounded-2xl bg-white p-5 sm:h-32 sm:w-60"
                >
                  <Image
                    src={c.logo}
                    alt={i >= clientes.length ? "" : c.nome}
                    width={c.largura}
                    height={c.altura}
                    sizes="240px"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GALERIA */}
        {galeria.length >= 3 && (
          <section className="pb-14 sm:pb-20 md:pb-28">
            <div className="mx-auto max-w-6xl px-5">
              <Reveal>
                <Titulo eyebrow="Em campo" sub="Imagens ilustrativas de obras e instalações.">
                  Nosso trabalho em imagens
                </Titulo>
              </Reveal>
              <ul className="mt-10 grid auto-rows-[9.5rem] grid-cols-2 gap-2.5 sm:mt-12 sm:auto-rows-[11rem] sm:gap-3 md:auto-rows-[14rem] md:grid-cols-4 [grid-auto-flow:dense]">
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

        {/* CHAMADA */}
        <section className="relative overflow-hidden py-14 sm:py-20 md:py-24">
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
                <h2 className="text-balance text-[1.75rem] font-extrabold leading-tight text-white sm:text-4xl">
                  Vamos conversar sobre o seu <span className="texto-brand">projeto</span>?
                </h2>
                <p className="mt-3 text-base text-slate-200 sm:mt-4 sm:text-lg">
                  Conte o que você precisa e a equipe da Vantech avalia o melhor caminho.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={wa("Olá! Vim pelo site e quero um orçamento.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-6 !py-3.5 text-base sm:!px-8 sm:!py-4 sm:text-lg"
                >
                  Chamar no WhatsApp <Icon name="arrow" />
                </a>
                <Link href="/#contato" className="btn-ghost !px-6 !py-3.5 text-base sm:!px-8 sm:!py-4 sm:text-lg">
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
