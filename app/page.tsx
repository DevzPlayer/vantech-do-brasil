import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import ChatWidget from "@/components/ChatWidget";
import Year from "@/components/Year";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";
import { fotos, fotosServicos } from "@/lib/imagens";
import { contatoOficial } from "@/lib/servicos";
import { clientes } from "@/lib/clientes";

export const metadata: Metadata = {
  title: "Clientes | Vantech Engenharia",
  description:
    "Empresas de telecomunicações, torres e infraestrutura com as quais a Vantech Engenharia trabalha.",
};

const wa = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;

// Frentes de trabalho mostradas com foto (ids de lib/servicos.ts / lib/imagens.ts).
const frentes = [
  {
    id: "implantacao-new-sites",
    titulo: "Implantação",
    texto: "Construção de new sites e de sites compartilhados.",
  },
  {
    id: "vistoria-tecnica",
    titulo: "Vistorias e laudos",
    texto: "Vistoria técnica e laudos de SPDA.",
  },
  {
    id: "manutencao",
    titulo: "Manutenção",
    texto: "Preventiva, corretiva e zeladoria dos sites.",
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

export default function ClientesPage() {
  const heroFoto = fotos.processo;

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

          {/* Foto no desktop: metade direita, some em degrade para o azul-marinho */}
          {heroFoto && (
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] lg:block">
              <Foto foto={heroFoto} priority sizes="55vw" className="fade-left absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-ink-950/30" />
            </div>
          )}

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-28 sm:pt-32 lg:min-h-[520px] lg:grid-cols-2 lg:pb-20 lg:pt-36">
            <div>
              <span className="eyebrow">Clientes</span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                Empresas com as quais a Vantech trabalha
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
                Operadoras, empresas de torres e fornecedores de tecnologia que contam com a
                Vantech na construção, na instalação e na manutenção da infraestrutura de suas
                redes.
              </p>
            </div>

            {/* Foto no celular/tablet */}
            {heroFoto && (
              <Foto
                foto={heroFoto}
                sizes="100vw"
                className="fade-top relative aspect-[16/10] w-full rounded-2xl lg:hidden"
              />
            )}
          </div>
        </section>

        {/* LOGOS */}
        <section className="border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo eyebrow="Quem confia na gente">Nossos clientes</Titulo>

            <Reveal>
              <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {clientes.map((c) => (
                  <li
                    key={c.nome}
                    className="flex h-36 items-center justify-center rounded-2xl bg-white p-6 sm:h-40"
                  >
                    <Image
                      src={c.logo}
                      alt={c.nome}
                      width={c.largura}
                      height={c.altura}
                      sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 45vw"
                      className="max-h-full w-auto max-w-full object-contain"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* O QUE FAZEMOS */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo
              eyebrow="O que fazemos"
              sub="Do projeto à manutenção, a Vantech cuida de cada etapa da infraestrutura dos sites."
            >
              Serviços para quem mantém as redes funcionando
            </Titulo>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {frentes.map((f, i) => {
                const foto = fotosServicos[f.id];
                return (
                  <Reveal key={f.id} delay={i * 80}>
                    <Link
                      href="/servicos#servicos"
                      className="group block overflow-hidden rounded-2xl border border-white/10 bg-ink-800/50"
                    >
                      {foto && (
                        <Foto
                          foto={foto}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="relative aspect-[4/3] w-full"
                        />
                      )}
                      <div className="p-6">
                        <h3 className="text-lg font-bold text-white">{f.titulo}</h3>
                        <p className="mt-1.5 text-base leading-relaxed text-slate-300">{f.texto}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 group-hover:text-white">
                          Ver serviços <Icon name="arrow" className="h-4 w-4" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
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
                  Quer trabalhar com a Vantech?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-blue-100">
                  Conte o que você precisa e a equipe da Vantech avalia o melhor caminho.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={wa("Olá! Vim pelo site e quero falar sobre um projeto.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chamar no WhatsApp <Icon name="arrow" />
                  </a>
                  <Link href="/servicos" className="btn-ghost !border-white/40">
                    Ver os serviços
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
              <li><Link href="/clientes" className="text-slate-300 hover:text-white">Clientes</Link></li>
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