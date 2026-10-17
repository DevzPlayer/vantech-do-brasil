import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import ChatWidget from "@/components/ChatWidget";
import { Icon } from "@/components/Icons";
import { clientes } from "@/lib/clientes";
import { contatoOficial } from "@/lib/servicos";

export const metadata: Metadata = {
  title: "Clientes | Vantech Engenharia",
  description:
    "Operadoras, empresas de torres e fornecedores de tecnologia que contam com a Vantech.",
};

export default function ClientesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden pb-16 pt-32 md:pb-20 md:pt-40">
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="orb absolute -right-24 top-10 h-96 w-96 rounded-full bg-accent/25 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-5">
            <Reveal>
              <span className="eyebrow">Clientes</span>
              <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                Empresas que contam com a Vantech
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
                Operadoras, empresas de torres e fornecedores de tecnologia em todo o país.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="pb-20 md:pb-28">
          <div className="mx-auto max-w-6xl px-5">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {clientes.map((c, i) => (
                <li key={c.nome} className="h-full">
                  <Reveal delay={(i % 4) * 70} variant="zoom" className="h-full">
                    <div className="logo-card flex h-40 items-center justify-center rounded-2xl bg-white p-6 sm:h-44">
                      <Image
                        src={c.logo}
                        alt={c.nome}
                        width={c.largura}
                        height={c.altura}
                        sizes="(min-width: 1024px) 240px, (min-width: 640px) 30vw, 45vw"
                        className="max-h-full w-auto max-w-full object-contain"
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal className="mt-16">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 p-8 sm:p-12">
                <div
                  aria-hidden="true"
                  className="orb absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand/25 blur-3xl"
                />
                <h2 className="relative max-w-xl text-2xl font-bold text-white sm:text-3xl">
                  Quer ver a Vantech no seu projeto?
                </h2>
                <p className="relative mt-3 max-w-xl text-lg text-slate-200">
                  Conte o que você precisa e a equipe avalia o melhor caminho.
                </p>
                <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={`https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent("Olá! Vim pelo site e quero falar sobre um projeto.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chamar no WhatsApp <Icon name="arrow" />
                  </a>
                  <Link href="/#contato" className="btn-ghost">Enviar mensagem</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
