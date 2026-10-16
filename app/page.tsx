import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import TowerArt from "@/components/TowerArt";
import ServicosExplorer from "@/components/ServicosExplorer";
import ChatWidget from "@/components/ChatWidget";
import Year from "@/components/Year";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";
import { fotos } from "@/lib/imagens";
import { contatoOficial, regioes } from "@/lib/servicos";

type IconName = React.ComponentProps<typeof Icon>["name"];

export const metadata: Metadata = {
  title: "Serviços | Vantech Engenharia",
  description:
    "Serviços de engenharia para telecomunicações, energia e infraestrutura: aquisição de sites, vistorias, obras civis e elétricas, instalações e manutenção preventiva.",
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

const areas = [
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
      "Redes e estações de energia, com obras elétricas de alta e baixa tensão e aterramento.",
  },
  {
    icon: "hardhat",
    titulo: "Infraestrutura",
    texto:
      "Obras civis, fundações e estruturas verticais, da escolha do local à manutenção.",
  },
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

export default function ServicosPage() {
  const heroFoto = fotos.hero;

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-ink-950">
          <div className="bg-grid absolute inset-0 opacity-30" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-accent/20 blur-3xl"
            aria-hidden="true"
          />

          {/* Foto no desktop: ocupa a metade direita e some em degrade para o azul-marinho */}
          {heroFoto && (
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block">
              <Foto foto={heroFoto} priority sizes="55vw" className="fade-left absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/30" />
            </div>
          )}

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-28 sm:pt-32 lg:min-h-[640px] lg:grid-cols-2 lg:pb-24 lg:pt-36">
            <div>
              <span className="eyebrow">Telecom · Energia · Infraestrutura</span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Soluções em <span className="text-brand">telecomunicações</span>, energia e
                infraestrutura
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                Do local escolhido à manutenção: veja o que a Vantech faz em cada etapa de um
                projeto e como cada serviço funciona.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#servicos" className="btn-primary">
                  Conhecer os serviços <Icon name="arrow" />
                </a>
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

            {/* Sem foto: composicao com a torre. Com foto: bloco no celular/tablet. */}
            {heroFoto ? (
              <Foto
                foto={heroFoto}
                sizes="100vw"
                className="fade-top relative aspect-[16/10] w-full rounded-2xl lg:hidden"
              />
            ) : (
              <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-sm lg:block">
                <TowerArt />
              </div>
            )}
          </div>
        </section>

        {/* APRESENTACAO */}
        <section className="border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal>
              <Titulo eyebrow="A empresa">Engenharia que sustenta a infraestrutura</Titulo>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de
                torres de telecomunicações, e também atua em redes de energia e obras. Ela não é
                uma operadora: trabalha na estrutura por trás das redes, apoiando quem precisa
                implantar, ampliar ou manter esses locais.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-ink-800/50">
                {areas.map((a) => (
                  <li key={a.titulo} className="flex gap-5 p-6 sm:p-7">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/5 text-sky-300">
                      <Icon name={a.icon as IconName} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{a.titulo}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-slate-300">{a.texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* SERVICOS */}
        <section id="servicos" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo
              eyebrow="O que fazemos"
              sub="Filtre por área e clique em um serviço. Cada um mostra o que a empresa informa, como ele funciona, aplicações e benefícios."
            >
              Escolha um serviço para ver os detalhes
            </Titulo>
            <div className="mt-12">
              <ServicosExplorer />
            </div>
          </div>
        </section>

        {/* COMO TRABALHAMOS */}
        <section className="relative overflow-hidden border-y border-white/10 bg-[#071634] py-20 md:py-28">
          {fotos.processo && (
            <Foto
              foto={fotos.processo}
              sizes="100vw"
              className="absolute inset-0 opacity-15"
            />
          )}
          <div className="relative mx-auto max-w-6xl px-5">
            <Titulo eyebrow="Como trabalhamos">Do diagnóstico à entrega</Titulo>

            <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-5 top-2 w-px bg-white/15 md:bottom-auto md:left-5 md:right-5 md:top-5 md:h-px md:w-auto"
              />
              {site.steps.map((s, i) => (
                <li key={s.title} className="relative pl-16 md:pl-0 md:pt-16">
                  <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white ring-8 ring-[#071634]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ATUACAO */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Titulo
                eyebrow="Onde atuamos"
                sub="Localidades informadas pela empresa. A disponibilidade depende do projeto; para outras cidades, fale com a equipe."
              >
                Presença em todas as regiões
              </Titulo>
            </div>

            <dl className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-ink-800/40">
              {regioes.map((r) => (
                <div key={r.nome} className="grid gap-2 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6">
                  <dt className="text-lg font-bold text-white">{r.nome}</dt>
                  <dd className="text-base leading-relaxed text-slate-300">{r.locais}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CHAMADA FINAL */}
        <section className="pb-24 md:pb-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1b4fb3] via-[#153f94] to-[#0c2559] p-8 text-center shadow-2xl shadow-black/30 sm:p-14">
              {fotos.contato && (
                <Foto
                  foto={fotos.contato}
                  sizes="100vw"
                  className="absolute inset-0 opacity-20"
                />
              )}
              <div className="relative">
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Tem um projeto em mente?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Conte o que você precisa e a equipe da Vantech avalia o melhor caminho.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={wa("Olá! Vim pelo site e quero um orçamento.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chamar no WhatsApp <Icon name="arrow" />
                  </a>
                  <Link href="/#contato" className="btn-ghost !border-white/40">
                    Enviar pelo formulário
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPE */}
      <footer className="border-t border-white/10 bg-ink-950 py-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.2fr_1fr_1.2fr]">
          <div>
            <Image
              src="/logo-dark.png"
              alt="Vantech Engenharia"
              width={900}
              height={342}
              className="h-12 w-auto"
            />
            <p className="mt-4 text-sm text-slate-400">{site.legalName}</p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Links</p>
            <ul className="mt-4 space-y-2.5 text-base">
              <li><Link href="/" className="text-slate-300 hover:text-white">Início</Link></li>
              <li><Link href="/servicos" className="text-slate-300 hover:text-white">Serviços</Link></li>
              <li><Link href="/#contato" className="text-slate-300 hover:text-white">Contato</Link></li>
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Contato</p>
            <ul className="mt-4 space-y-2.5 text-base text-slate-300">
              <li>{contatoOficial.telefone}</li>
              <li>{contatoOficial.endereco}</li>
            </ul>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-sm text-slate-500">
          © <Year /> {site.legalName}. Todos os direitos reservados.
        </p>
      </footer>

      <ChatWidget />
    </>
  );
}