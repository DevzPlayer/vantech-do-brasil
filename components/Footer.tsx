import Image from "next/image";
import Link from "next/link";
import Year from "@/components/Year";
import { site } from "@/lib/site";
import { contatoOficial } from "@/lib/servicos";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950 py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Image
            src="/logo-dark.png"
            alt="Vantech Engenharia"
            width={900}
            height={342}
            className="h-16 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Engenharia civil com foco em torres de telecomunicações, redes de energia e obras.
          </p>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Navegação</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {[
              ["/", "Início"],
              ["/servicos", "Serviços"],
              ["/clientes", "Clientes"],
              ["/quem-somos", "Quem somos"],
              ["/#contato", "Contato"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-anim text-slate-300 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Serviços</p>
          <ul className="mt-4 space-y-2.5 text-base text-slate-300">
            <li>Implantação de sites</li>
            <li>Reforços e estruturas</li>
            <li>Elétrica e SPDA</li>
            <li>Vistorias e laudos</li>
            <li>Manutenção</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">Contato</p>
          <ul className="mt-4 space-y-2.5 text-base text-slate-300">
            <li>{contatoOficial.telefone}</li>
            <li>{contatoOficial.endereco}</li>
          </ul>
        </div>
      </div>

      <p className="relative mx-auto mt-10 max-w-6xl border-t border-white/10 px-5 pt-6 text-sm text-slate-500">
        © <Year /> {site.legalName}. Todos os direitos reservados.
        <Link href="/login" className="ml-4 text-slate-600 transition hover:text-slate-300">
          Área restrita
        </Link>
      </p>
    </footer>
  );
}
