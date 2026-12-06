"use client";
import { useState, type FormEvent } from "react";
import { site, waLink } from "@/lib/site";
import { servicos } from "@/lib/servicos";
import { Icon } from "./Icons";

const options = [...servicos.map((s) => s.titulo), "Outro"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = [
      `Olá! Vim pelo site da ${site.name}.`,
      `Nome: ${d.nome}`,
      `Telefone: ${d.telefone}`,
      `Serviço: ${d.servico}`,
      `Mensagem: ${d.mensagem}`,
    ].join("\n");
    window.open(waLink(text), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-400">Nome</span>
          <input name="nome" required autoComplete="name" className="field" placeholder="Seu nome" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-400">Telefone / WhatsApp</span>
          <input name="telefone" required type="tel" autoComplete="tel" className="field" placeholder="(00) 00000-0000" />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-400">Serviço de interesse</span>
        <select name="servico" required className="field" defaultValue="">
          <option value="" disabled>
            Selecione um serviço
          </option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-slate-400">Conte um pouco sobre a demanda</span>
        <textarea name="mensagem" required rows={4} className="field resize-none" placeholder="Local, prazo, tipo de obra..." />
      </label>
      <button type="submit" className="btn-primary w-full">
        Enviar pelo WhatsApp <Icon name="arrow" />
      </button>
      {sent && (
        <p className="flex items-center gap-2 text-sm text-emerald-400">
          <Icon name="check" className="h-4 w-4" /> Abrimos o WhatsApp com sua mensagem pronta. É só enviar!
        </p>
      )}
    </form>
  );
}