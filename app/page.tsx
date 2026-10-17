import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import ContactForm from "@/components/ContactForm";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import GlowCard from "@/components/GlowCard";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";
import { fotos, fotosServicos, type FotoInfo } from "@/lib/imagens";
import { servicos, regioes, contatoOficial } from "@/lib/servicos";
import { clientes } from "@/lib/clientes";

type IconName = React.ComponentProps<typeof Icon>["name"];

export const metadata: Metadata = {
  title: "Vantech Engenharia | Telecomunicações, energia e infraestrutura",
  description:
    "Engenharia civil com foco na construção e manutenção de torres de telecomunicações, redes de energia e obras. Implantação de sites, reforços, vistorias, laudos de SPDA e manutenção.",
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

const pilares = [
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
      "Instalações e manutenção elétrica de média e baixa tensão, com laudos de SPDA para proteção contra descargas atmosféricas.",
  },
  {
    icon: "hardhat",
    titulo: "Infraestrutura",
    texto:
      "Implantação de sites, reforços, estruturas metálicas, vias de acesso e faixa de servidão, da implantação à manutenção.",
  },
];

const destaques = [
  "Engenharia civil com foco em torres de telecomunicações",
  "Atuação também em redes de energia e obras",
  "Presença em todas as regiões do país",
];

const galeria = [
  fotos.hero,
  fotos.processo,
  fotos.contato,
  fotosServicos["implantacao-new-sites"],
  fotosServicos["implantacao-sites-compartilhados"],
  fotosServicos["reforcos"],
  fotosServicos["vistoria-tecnica"],
  fotosServicos["manutencao"],
].filter((f): f is NonNullable<FotoInfo> => Boolean(f));

// Posicao de cada foto na galeria (so quando ha exatamente 8 fotos; senao, grade simples).
const spansGaleria = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "",
  "",
  "",
  "",
  "md:col-span-2",
];

function Titulo({
  eyebrow,
  children,
  sub,
}: {
  eyebrow: string;
  children: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="max-w-3xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
        {children}
      </h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-slate-300">{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* BANNERS (troca automática) */}
        <HeroSlider />

        {/* SERVICOS */}
        <section id="servicos" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
          <div
            aria-hidden="true"
            className="orb pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo
                eyebrow="Nossos serviços"
                sub="Da implantação à manutenção, a Vantech cuida de cada etapa da infraestrutura dos sites."
              >
                Soluções para cada etapa do <span className="texto-brand">projeto</span>
              </Titulo>
            </Reveal>

            {/* 6 colunas: cada cartao ocupa 2; se sobrarem cartoes na ultima linha, eles se esticam e a grade fecha certinha */}
            <ul className="mt-14 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-6">
              {servicos.map((s, i) => {
                const n = servicos.length;
                const resto = n % 3;
                let span = "lg:col-span-2";
                if (resto === 2 && i >= n - 2) span = "lg:col-span-3";
                if (resto === 1 && i === n - 1) span = "lg:col-span-6";
                const ultimoImpar = n % 2 === 1 && i === n - 1 ? "sm:max-lg:col-span-2" : "";
                return (
                  <li key={s.id} className={`h-full ${span} ${ultimoImpar}`}>
                    <Reveal delay={(i % 3) * 90} className="h-full">
                      <GlowCard
                        href="/servicos#servicos"
                        className="group flex h-full min-h-[17rem] flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/80 p-7 transition duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-2xl hover:shadow-brand/15"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute right-5 top-4 text-5xl font-extrabold text-white/[0.05] transition duration-500 group-hover:-translate-y-1 group-hover:text-brand/20"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="grid h-14 w-14 place-items-center rounded-xl bg-white/5 text-sky-300 transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand/40">
                          <Icon name={s.icon as IconName} className="h-7 w-7" />
                        </span>
                        <h3 className="mt-6 text-xl font-bold leading-snug text-white">{s.titulo}</h3>
                        <p className="mt-3 flex-1 text-base leading-relaxed text-slate-300">
                          {s.resumo}
                        </p>
                        <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-sky-300 transition group-hover:text-brand">
                          Saiba mais
                          <Icon
                            name="arrow"
                            className="h-4 w-4 transition duration-300 group-hover:translate-x-2"
                          />
                        </span>
                      </GlowCard>
                    </Reveal>
                  </li>
                );
              })}
            </ul>

            <Reveal className="mt-12 text-center">
              <Link href="/servicos" className="btn-ghost">
                Ver detalhes de todos os serviços <Icon name="arrow" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="relative overflow-hidden border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden="true" />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Expertise técnica">Engenharia aplicada a ambientes reais</Titulo>
            </Reveal>

            <div className="mt-12 grid auto-rows-fr gap-5 md:grid-cols-3">
              {pilares.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 100} className="h-full">
                  <div className="group h-full rounded-2xl border border-white/10 bg-ink-900/80 p-8 transition duration-300 hover:-translate-y-2 hover:border-accent/60 hover:bg-ink-800 hover:shadow-2xl hover:shadow-accent/20">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-accent/20 text-sky-300 transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                      <Icon name={p.icon as IconName} className="h-8 w-8" />
                    </span>
                    <h3 className="mt-7 text-2xl font-bold text-white">{p.titulo}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="relative scroll-mt-20 overflow-hidden py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
            <Reveal variant="left">
              <Titulo eyebrow="Sobre a empresa">Engenharia que sustenta a infraestrutura</Titulo>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de
                torres de telecomunicações, e também atua em redes de energia e obras. Ela não é
                uma operadora: trabalha na estrutura por trás das redes, apoiando quem precisa
                implantar, ampliar ou manter esses locais.
              </p>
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
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/quem-somos" className="btn-primary">
                  Conheça a Vantech <Icon name="arrow" />
                </Link>
                <Link href="/servicos" className="btn-ghost">
                  Ver serviços
                </Link>
              </div>
            </Reveal>

            {fotos.processo && (
              <Reveal variant="right" delay={100}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/40 via-transparent to-accent/40 blur-xl"
                  />
                  <Foto
                    foto={fotos.processo}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="zoom-foto relative aspect-[4/3] w-full rounded-2xl border border-white/10"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </section>

        {/* CLIENTES */}
        <section id="clientes" className="relative scroll-mt-20 overflow-hidden border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Reveal>
                <Titulo
                  eyebrow="Clientes"
                  sub="Operadoras, empresas de torres e fornecedores de tecnologia que contam com a Vantech."
                >
                  Empresas com as quais trabalhamos
                </Titulo>
              </Reveal>
              <Link href="/clientes" className="btn-ghost self-start md:self-auto">
                Ver todos os clientes <Icon name="arrow" />
              </Link>
            </div>
          </div>

          {/* faixa que rola sozinha: sem sobra de cartoes e sem tamanhos diferentes */}
          <div className="marquee mt-14">
            <ul className="marquee-track" aria-label="Logos de clientes">
              {[...clientes, ...clientes].map((c, i) => (
                <li
                  key={`${c.nome}-${i}`}
                  aria-hidden={i >= clientes.length ? true : undefined}
                  className="logo-card flex h-32 w-56 shrink-0 items-center justify-center rounded-2xl bg-white p-5 sm:h-36 sm:w-64"
                >
                  <Image
                    src={c.logo}
                    alt={i >= clientes.length ? "" : c.nome}
                    width={c.largura}
                    height={c.altura}
                    sizes="256px"
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GALERIA */}
        <section id="galeria" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo
                eyebrow="Galeria"
                sub="Imagens ilustrativas de obras e instalações de telecomunicações."
              >
                Infraestrutura em imagens
              </Titulo>
            </Reveal>

            <ul className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-3 [grid-auto-flow:dense] md:auto-rows-[13rem] md:grid-cols-4">
              {galeria.map((f, i) => (
                <li
                  key={f.src}
                  className={`h-full ${galeria.length === 8 ? spansGaleria[i] : ""}`}
                >
                  <Reveal variant="zoom" delay={(i % 4) * 70} className="h-full">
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

        {/* COMO TRABALHAMOS */}
        <section
          id="processo"
          className="relative scroll-mt-20 overflow-hidden border-y border-white/10 bg-[#071634] py-20 md:py-28"
        >
          {fotos.processo && (
            <Foto foto={fotos.processo} sizes="100vw" className="absolute inset-0 opacity-15" />
          )}
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <Titulo eyebrow="Como trabalhamos">Do diagnóstico à entrega</Titulo>
            </Reveal>

            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-5 top-2 w-px bg-white/15 md:bottom-auto md:left-5 md:right-5 md:top-5 md:h-px md:w-auto"
              />
              {site.steps.map((s, i) => (
                <li key={s.title} className="group relative pl-16 md:pl-0 md:pt-16">
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white ring-8 ring-[#071634] transition duration-300 group-hover:scale-125 group-hover:shadow-lg group-hover:shadow-brand/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold text-white transition group-hover:text-brand">{s.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ATUACAO */}
        <section id="atuacao" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Titulo
              eyebrow="Onde atuamos"
              sub="Localidades informadas pela empresa. A disponibilidade depende do projeto; para outras cidades, fale com a equipe."
            >
              Presença em todas as regiões
            </Titulo>

            <dl className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-ink-800/40">
              {regioes.map((r) => (
                <div key={r.nome} className="grid gap-2 p-5 transition duration-300 hover:bg-white/5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6">
                  <dt className="border-l-2 border-brand pl-3 text-lg font-bold text-white">{r.nome}</dt>
                  <dd className="text-base leading-relaxed text-slate-300">{r.locais}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CHAMADA */}
        <section className="relative overflow-hidden py-20 md:py-24">
          {fotos.contato && (
            <Foto foto={fotos.contato} sizes="100vw" className="absolute inset-0 opacity-30" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-900/85 to-ink-800/70" aria-hidden="true" />
          <Reveal className="relative mx-auto max-w-6xl px-5">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Precisa de engenharia para o seu <span className="texto-brand">site</span>?
                </h2>
                <p className="mt-4 text-lg text-slate-200">
                  Fale com a equipe da Vantech e descubra o melhor caminho para o seu projeto.
                </p>
              </div>
              <a
                href={wa("Olá! Vim pelo site e quero um orçamento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 !px-8 !py-4 text-lg"
              >
                Chamar no WhatsApp <Icon name="arrow" />
              </a>
            </div>
          </Reveal>
        </section>

        {/* CONTATO */}
        <section id="contato" className="scroll-mt-20 border-t border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Titulo
                eyebrow="Fale conosco"
                sub="Conte o que você precisa e a equipe da Vantech avalia o melhor caminho para o seu projeto."
              >
                Tem um projeto em mente?
              </Titulo>

              <dl className="mt-10 space-y-6">
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Telefone
                  </dt>
                  <dd className="mt-1.5 text-lg text-white">
                    <a href={`tel:+${contatoOficial.whatsapp}`} className="hover:underline">
                      {contatoOficial.telefone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Endereço
                  </dt>
                  <dd className="mt-1.5 text-lg text-white">{contatoOficial.endereco}</dd>
                </div>
              </dl>

              <a
                href={wa("Olá! Vim pelo site e quero um orçamento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-10"
              >
                Chamar no WhatsApp <Icon name="arrow" />
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-ink-800/50 p-6 shadow-xl shadow-black/20 transition duration-300 hover:border-white/20 sm:p-8">
              <h3 className="text-xl font-bold text-white">Envie uma mensagem</h3>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <ChatWidget />
    </>
  );
}
