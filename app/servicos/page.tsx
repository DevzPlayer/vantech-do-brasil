import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import ServicosExplorer from "@/components/ServicosExplorer";
import ChatWidget from "@/components/ChatWidget";
import Year from "@/components/Year";
import { Icon } from "@/components/Icons";
import { site } from "@/lib/site";
import { regioes } from "@/lib/servicos";

type IconName = React.ComponentProps<typeof Icon>["name"];

export const metadata: Metadata = {
  title: "Serviços | Vantech Engenharia",
  description:
    "Serviços de engenharia para telecomunicações, energia e infraestrutura: aquisição de sites, vistorias, obras civis e elétricas, instalações e manutenção preventiva.",
};

const wa = (msg: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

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
      "Redes e estações de energia, com obras elétricas de alta e baixa tensão e aterramento.",
  },
  {
    icon: "hardhat",
    titulo: "Infraestrutura",
    texto:
      "Obras civis, fundações e estruturas verticais, da escolha do local à manutenção.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="bg-grid relative overflow-hidden pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-brand/10 blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-5">
            <span className="eyebrow">Serviços</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl">
              Soluções em <span className="text-brand">telecomunicações, energia e infraestrutura</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-400">
              Do local escolhido à manutenção: veja o que a Vantech faz em cada etapa de um projeto
              e como cada serviço funciona.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#servicos" className="btn-primary">
                Conhecer os serviços <Icon name="arrow" />
              </a>
              <a
                href={wa("Olá! Vim pelo site e quero falar sobre um projeto.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* VISAO GERAL */}
        <section className="border-y border-white/10 bg-ink-900/60 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  Engenharia que sustenta a infraestrutura
                </h2>
                <p className="mt-4 text-lg text-slate-400">
                  A Vantech é uma empresa de engenharia civil com foco na construção e manutenção de
                  torres de telecomunicações, e também atua em redes de energia e obras. Ela não é
                  uma operadora: trabalha na estrutura por trás das redes, apoiando quem precisa
                  implantar, ampliar ou manter esses locais.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {pilares.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 80}>
                  <div className="card h-full">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/20 text-sky-300">
                      <Icon name={p.icon as IconName} className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-white">{p.titulo}</h3>
                    <p className="mt-2 text-sm text-slate-400">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICOS */}
        <section id="servicos" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <span className="eyebrow">O que fazemos</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Escolha um serviço para ver os detalhes
            </h2>
            <p className="mt-4 max-w-2xl text-slate-400">
              Filtre por área e clique em um cartão. Cada serviço mostra o que a empresa informa,
              uma explicação geral de como ele funciona, aplicações e benefícios.
            </p>
            <div className="mt-10">
              <ServicosExplorer />
            </div>
          </div>
        </section>

        {/* COMO TRABALHAMOS */}
        <section className="border-y border-white/10 bg-ink-900/60 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <span className="eyebrow">Como trabalhamos</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Do diagnóstico à entrega</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-4">
              {site.steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 80}>
                    <div className="card h-full">
                      <span className="text-3xl font-extrabold text-brand">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="mt-3 font-bold text-white">{s.title}</h3>
                      <p className="mt-2 text-sm text-slate-400">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ATUACAO */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-5">
            <span className="eyebrow">Onde atuamos</span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Presença em todas as regiões</h2>
            <p className="mt-4 max-w-2xl text-slate-400">
              Localidades informadas pela empresa. Para outras cidades, fale com a equipe.
            </p>
            <dl className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {regioes.map((r) => (
                <div key={r.nome} className="card">
                  <dt className="font-bold text-white">{r.nome}</dt>
                  <dd className="mt-2 text-sm text-slate-400">{r.locais}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-5">
            <div className="rounded-3xl bg-gradient-to-br from-ink-700 to-ink-900 p-8 text-center sm:p-12">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Tem um projeto em mente?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-300">
                Conte o que você precisa e a equipe da Vantech avalia o melhor caminho.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={wa("Olá! Vim pelo site e quero um orçamento.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Chamar no WhatsApp <Icon name="arrow" />
                </a>
                <Link href="/#contato" className="btn-ghost">
                  Ir para o formulário
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-ink-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-slate-500 sm:flex-row">
          <p>
            © <Year /> {site.legalName}. Todos os direitos reservados.
          </p>
          <Link href="/" className="hover:text-white">
            Voltar ao início
          </Link>
        </div>
      </footer>

      <ChatWidget />
    </>
  );
}