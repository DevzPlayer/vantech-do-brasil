import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import Reveal from "@/components/Reveal";
import Foto from "@/components/Foto";
import ContactForm from "@/components/ContactForm";
import ChatWidget from "@/components/ChatWidget";
import Year from "@/components/Year";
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
        <section id="servicos" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo
              eyebrow="Nossos serviços"
              sub="Da implantação à manutenção, a Vantech cuida de cada etapa da infraestrutura dos sites."
            >
              Soluções para cada etapa do projeto
            </Titulo>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {servicos.map((s, i) => (
                <li key={s.id}>
                  <Reveal delay={(i % 3) * 80}>
                    <Link
                      href="/servicos#servicos"
                      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-ink-800/50 p-6 transition hover:border-white/25 hover:bg-ink-800"
                    >
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-sky-300">
                        <Icon name={s.icon as IconName} className="h-6 w-6" />
                      </span>
                      <h3 className="mt-5 text-lg font-bold text-white">{s.titulo}</h3>
                      <p className="mt-2 flex-1 text-base leading-relaxed text-slate-300">
                        {s.resumo}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-300 group-hover:text-white">
                        Saiba mais <Icon name="arrow" className="h-4 w-4" />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* EXPERTISE */}
        <section className="border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo eyebrow="Expertise técnica">Engenharia aplicada a ambientes reais</Titulo>

            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
              {pilares.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 80}>
                  <div className="h-full bg-ink-900 p-7 sm:p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-xl bg-accent/20 text-sky-300">
                      <Icon name={p.icon as IconName} className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 text-xl font-bold text-white">{p.titulo}</h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-300">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="sobre" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <Titulo eyebrow="Sobre a empresa">Engenharia que sustenta a infraestrutura</Titulo>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
                A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de
                torres de telecomunicações, e também atua em redes de energia e obras. Ela não é
                uma operadora: trabalha na estrutura por trás das redes, apoiando quem precisa
                implantar, ampliar ou manter esses locais.
              </p>
              <ul className="mt-8 space-y-3">
                {destaques.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-base text-slate-200">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </Reveal>

            {fotos.processo && (
              <Reveal delay={100}>
                <Foto
                  foto={fotos.processo}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl"
                />
              </Reveal>
            )}
          </div>
        </section>

        {/* CLIENTES */}
        <section id="clientes" className="scroll-mt-20 border-y border-white/10 bg-ink-900/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <Titulo
                eyebrow="Clientes"
                sub="Operadoras, empresas de torres e fornecedores de tecnologia que contam com a Vantech."
              >
                Empresas com as quais trabalhamos
              </Titulo>
              <Link href="/clientes" className="btn-ghost self-start md:self-auto">
                Ver todos os clientes
              </Link>
            </div>

            <Reveal>
              <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {clientes.map((c) => (
                  <li
                    key={c.nome}
                    className="flex h-32 items-center justify-center rounded-2xl bg-white p-5 sm:h-36"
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

        {/* GALERIA */}
        <section id="galeria" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo
              eyebrow="Galeria"
              sub="Imagens ilustrativas de obras e instalações de telecomunicações."
            >
              Infraestrutura em imagens
            </Titulo>

            <Reveal>
              <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
                {galeria.map((f) => (
                  <li key={f.src}>
                    <Foto
                      foto={f}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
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
                <div key={r.nome} className="grid gap-2 p-5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6">
                  <dt className="text-lg font-bold text-white">{r.nome}</dt>
                  <dd className="text-base leading-relaxed text-slate-300">{r.locais}</dd>
                </div>
              ))}
            </dl>
          </div>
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

            <div className="rounded-2xl border border-white/10 bg-ink-800/50 p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white">Envie uma mensagem</h3>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPE */}
      <footer className="border-t border-white/10 bg-ink-950 py-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Image
              src="/logo-dark.png"
              alt="Vantech Engenharia"
              width={900}
              height={342}
              className="h-12 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Engenharia civil com foco em torres de telecomunicações, redes de energia e obras.
            </p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5 text-base">
              <li><a href="#inicio" className="text-slate-300 hover:text-white">Início</a></li>
              <li><Link href="/servicos" className="text-slate-300 hover:text-white">Serviços</Link></li>
              <li><Link href="/clientes" className="text-slate-300 hover:text-white">Clientes</Link></li>
              <li><a href="#sobre" className="text-slate-300 hover:text-white">Sobre</a></li>
              <li><a href="#contato" className="text-slate-300 hover:text-white">Contato</a></li>
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Serviços
            </p>
            <ul className="mt-4 space-y-2.5 text-base text-slate-300">
              <li>Implantação de sites</li>
              <li>Reforços e estruturas</li>
              <li>Elétrica e SPDA</li>
              <li>Vistorias e laudos</li>
              <li>Manutenção</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Contato
            </p>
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