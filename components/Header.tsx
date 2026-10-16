"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icons";

type NavItem = { label: string; href: string };

// Aba "Clientes" logo depois de "Serviços" (ou no fim, se "Serviços" não existir em site.nav).
// Se um dia você colocar "/clientes" direto em site.nav, esta parte não duplica o link.
const nav: NavItem[] = (() => {
  const itens: NavItem[] = [...site.nav];
  if (!itens.some((n) => n.href === "/clientes")) {
    const i = itens.findIndex((n) => n.label === "Serviços");
    itens.splice(i >= 0 ? i + 1 : itens.length, 0, { label: "Clientes", href: "/clientes" });
  }
  return itens;
})();

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Links com "#" funcionam na home; em outras paginas viram "/#...".
  const link = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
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
            className="h-11 w-auto"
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
                className={`text-[15px] font-medium underline-offset-8 transition hover:text-white hover:underline ${
                  ativo ? "text-white underline" : "text-slate-200"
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
              className="rounded-lg px-3 py-3.5 text-base text-slate-100 hover:bg-white/5"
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