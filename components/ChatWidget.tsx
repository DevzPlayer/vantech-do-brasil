"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { waLink } from "@/lib/site";

type Quote = string | null | undefined;

type Msg = {
  id?: string;
  from: "visitor" | "agent" | "system";
  text: string;
  ts: number;
  quote?: Quote;
};

// Vazio = mesma origem (o Next repassa /socket.io para o servidor de chat).
// Em producao, defina NEXT_PUBLIC_CHAT_URL com a URL publica do chat-server.
const CHAT_URL_ENV = process.env.NEXT_PUBLIC_CHAT_URL || "";

// Um endereco "localhost" so funciona no proprio computador do servidor; para visitantes de fora
// ele apontaria para a maquina deles. Nesse caso usamos a mesma origem (proxy do Next).
function urlDoChat() {
  if (!CHAT_URL_ENV) return "";
  const local = /\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(CHAT_URL_ENV);
  const paginaLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  return local && !paginaLocal ? "" : CHAT_URL_ENV;
}

function getSid() {
  try {
    let sid = localStorage.getItem("chat_sid");
    if (!sid) {
      sid =
        (crypto.randomUUID?.() ||
          Math.random().toString(36).slice(2) + Date.now().toString(36)) + "";
      sid = sid.replace(/[^a-zA-Z0-9-]/g, "").padEnd(16, "0").slice(0, 64);
      localStorage.setItem("chat_sid", sid);
    }
    return sid;
  } catch {
    return "anon" + Math.random().toString(36).slice(2).padEnd(16, "0");
  }
}

function hhmm(ts: number) {
  const d = new Date(ts);
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

// Paginas internas (login/painel) nao mostram o chat de visitantes.
export default function ChatWidget() {
  const pathname = usePathname();
  if (pathname.startsWith("/painel") || pathname.startsWith("/login")) return null;
  return <Chat />;
}

function Chat() {
  const [open, setOpen] = useState(false);
  const [conectado, setConectado] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [wa, setWa] = useState(true);
  const [name, setName] = useState("");
  const [unread, setUnread] = useState(0);
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sockRef = useRef<Socket | null>(null);
  const openRef = useRef(false);
  const seenRef = useRef<Set<string>>(new Set());
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  function alternar() {
    setOpen((v) => !v);
    setUnread(0);
  }

  useEffect(() => {
    let cancelled = false;
    let socket: Socket | null = null;

    (async () => {
      const { io } = await import("socket.io-client");
      if (cancelled) return;

      const opts = {
        transports: ["polling", "websocket"] as ("polling" | "websocket")[],
        reconnectionDelayMax: 30000,
      };
      const url = urlDoChat();
      socket = url ? io(url, opts) : io(opts);
      sockRef.current = socket;

      socket.on("connect", () => {
        setConectado(true);
        setFalhou(false);
        socket?.emit("join", { sid: getSid(), page: window.location.pathname });
      });
      socket.on("disconnect", () => setConectado(false));
      socket.on("connect_error", () => {
        setConectado(false);
        setFalhou(true);
      });
      socket.on("init", (d: { history: Msg[]; wa: boolean; name?: string }) => {
        seenRef.current = new Set(
          (d.history || []).map((x) => x.id).filter(Boolean) as string[],
        );
        setMsgs(d.history || []);
        setWa(d.wa !== false);
        if (d.name) setName(d.name);
      });
      socket.on("session", (d: { name?: string }) => {
        if (d?.name) setName(d.name);
      });
      socket.on("wa_status", (v: boolean) => setWa(Boolean(v)));
      socket.on("typing", (on: boolean) => {
        setTyping(Boolean(on));
        if (typingTimer.current) clearTimeout(typingTimer.current);
        if (on) {
          typingTimer.current = setTimeout(() => setTyping(false), 9000);
        }
      });
      socket.on("msg", (m: Msg) => {
        if (m.id) {
          if (seenRef.current.has(m.id)) return;
          seenRef.current.add(m.id);
        }
        setMsgs((prev) => [...prev, m]);
        if (m.from === "agent") {
          setTyping(false);
          if (!openRef.current) setUnread((n) => n + 1);
        }
      });
    })();

    return () => {
      cancelled = true;
      socket?.disconnect();
      sockRef.current = null;
      if (typingTimer.current) clearTimeout(typingTimer.current);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, open, typing]);

  function send(e?: React.FormEvent) {
    e?.preventDefault();
    const t = text.trim();
    if (!t || !sockRef.current || !conectado) return;
    sockRef.current.emit("send", { text: t });
    setText("");
  }

  return (
    <>
      {open && (
        <div
          className="fixed bottom-24 right-4 z-50 flex h-[32rem] max-h-[calc(100dvh-8rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#081a3d] shadow-2xl"
          role="dialog"
          aria-label="Atendimento por chat"
        >
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#0a2560] to-[#1450b8] px-4 py-3.5 text-white">
            <div className="relative shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#e0530a] text-base font-bold shadow-lg shadow-black/20">
                V
              </div>
              <span
                aria-hidden="true"
                className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-[#0f3a8a] ${
                  conectado && wa ? "bg-emerald-400" : "bg-slate-400"
                }`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Atendimento Vantech</p>
              <p className="truncate text-xs text-white/80" aria-live="polite">
                {!conectado ? (falhou ? "Indisponível no momento" : "Conectando...") : !wa ? "Equipe offline no momento" : typing ? "digitando..." : name ? `Olá, ${name}! Equipe online` : "Equipe online · respondemos em minutos"}
              </p>
            </div>
            <button
              onClick={alternar}
              aria-label="Fechar chat"
              className="rounded-full p-1.5 hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div
            className="flex-1 space-y-2 overflow-y-auto bg-[#06122b] px-3 py-3"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,.035) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
            }}
          >
            {msgs.map((m, i) => {
              if (m.from === "system") {
                return (
                  <p key={i} className="mx-auto max-w-[90%] rounded-lg bg-white/10 px-3 py-1.5 text-center text-xs text-white/70">
                    {m.text}
                  </p>
                );
              }
              const mine = m.from === "visitor";
              return (
                <div key={i} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3 py-2 text-sm shadow ${
                      mine
                        ? "rounded-br-sm bg-[#e0530a] text-white"
                        : "rounded-bl-sm bg-[#14306b] text-white"
                    }`}
                  >
                    {m.quote ? (
                      <div className="mb-1.5 overflow-hidden rounded-lg border-l-4 border-[#ffb27a] bg-black/25 px-2 py-1 text-xs text-white/75">
                        <p className="line-clamp-3 whitespace-pre-wrap break-words">{m.quote}</p>
                      </div>
                    ) : null}
                    <p className="whitespace-pre-wrap break-words">{m.text}</p>
                    <p className="mt-0.5 text-right text-[10px] text-white/50">{hhmm(m.ts)}</p>
                  </div>
                </div>
              );
            })}
            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-[#14306b] px-3 py-3 shadow">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60" />
                </div>
              </div>
            )}
            {conectado && !wa && (
              <div className="mx-auto max-w-[92%] rounded-xl bg-white/10 px-4 py-3 text-center text-sm text-white/85">
                <p>A equipe pode demorar a ver mensagens por aqui agora. Se preferir, fale direto pelo WhatsApp:</p>
                <a
                  href={waLink("Olá! Vim pelo site e quero falar com a equipe.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block rounded-full bg-[#25d366] px-4 py-1.5 font-semibold text-white hover:brightness-110"
                >
                  Abrir WhatsApp
                </a>
              </div>
            )}
            {falhou && !conectado && (
              <div className="mx-auto max-w-[92%] rounded-xl bg-white/10 px-4 py-3 text-center text-sm text-white/85">
                <p>O chat está indisponível agora. Fale com a equipe pelo WhatsApp:</p>
                <a
                  href={waLink("Olá! Vim pelo site e quero falar com a equipe.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block rounded-full bg-[#25d366] px-4 py-1.5 font-semibold text-white hover:brightness-110"
                >
                  Abrir WhatsApp
                </a>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-white/10 bg-[#081a3d] p-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Digite sua mensagem"
              maxLength={1000}
              className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-[#ff6a1a]/60"
            />
            <button
              type="submit"
              disabled={!text.trim() || !conectado}
              aria-label="Enviar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ff6a1a] text-white disabled:opacity-40"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a.993.993 0 00-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      <button
        onClick={alternar}
        aria-label={open ? "Fechar chat" : "Abrir chat de atendimento"}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-xl transition hover:scale-105"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.86 11.86 0 0012.04 0C5.5 0 .2 5.3.2 11.83c0 2.08.54 4.1 1.57 5.89L0 24l6.43-1.69a11.8 11.8 0 005.6 1.43h.01c6.53 0 11.84-5.3 11.84-11.83 0-3.16-1.23-6.13-3.36-8.43zM12.04 21.7h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.82 1 1.02-3.72-.23-.38a9.84 9.84 0 01-1.51-5.2c0-5.44 4.43-9.87 9.88-9.87 2.63 0 5.1 1.03 6.96 2.9a9.8 9.8 0 012.9 6.98c0 5.45-4.43 9.88-9.8 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold">
            {unread}
          </span>
        )}
      </button>
    </>
  );
}