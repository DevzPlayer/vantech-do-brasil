"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icons";

type NavItem = { label: string; href: string };

// Menu do topo. Os links com "#" apontam para as seções da home (ids em app/page.tsx);
// em outras páginas eles viram "/#..." automaticamente.
const nav: NavItem[] = [
  { label: "Serviços", href: "/servicos" },
  { label: "Clientes", href: "/clientes" },
  { label: "Como trabalhamos", href: "#processo" },
  { label: "Quem somos", href: "/quem-somos" },
  { label: "Atuação", href: "#atuacao" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progresso, setProgresso] = useState(0);

  // Links com "#" funcionam na home; em outras paginas viram "/#...".
  const link = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled || open
          ? "border-b border-white/10 bg-ink-950/90 backdrop-blur"
          : ""
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <a
          href={link("#inicio")}
          aria-label="Vantech Engenharia - início"
          className="flex items-center"
        >
          <Image
            src="/logo-dark.png"
            alt="Vantech Engenharia"
            width={900}
            height={342}
            priority
            className="h-14 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.25)] transition duration-300 hover:scale-105 md:h-16"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((n) => {
            const ativo = n.href === pathname;
            return (
              <a
                key={n.href}
                href={link(n.href)}
                aria-current={ativo ? "page" : undefined}
                className={`link-anim py-1 text-[15px] font-medium transition hover:text-white ${
                  ativo ? "text-white" : "text-slate-200"
                }`}
              >
                {n.label}
              </a>
            );
          })}
          <a href={link("#contato")} className="btn-primary !px-5 !py-2.5 text-[15px]">
            Orçamento
          </a>
        </nav>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg text-white md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-brand to-[#ffb066] transition-opacity"
        style={{ transform: `scaleX(${progresso})`, opacity: scrolled ? 1 : 0 }}
      />

      {open && (
        <nav
          className="flex flex-col gap-1 border-t border-white/10 px-5 pb-5 pt-3 md:hidden"
          aria-label="Menu móvel"
        >
          {nav.map((n) => (
            <a
              key={n.href}
              href={link(n.href)}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3.5 text-base text-slate-100 transition hover:translate-x-1 hover:bg-white/5 hover:text-brand"
            >
              {n.label}
            </a>
          ))}
          <a
            href={link("#contato")}
            onClick={() => setOpen(false)}
            className="btn-primary mt-2"
          >
            Solicitar orçamento
          </a>
        </nav>
      )}
    </header>
  );
}
