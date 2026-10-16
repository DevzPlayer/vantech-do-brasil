#requires -Version 5.1
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

# ============================================================
# VANTECH — CHAT DO SITE + PONTE WHATSAPP
# Este arquivo deve ser salvo como UTF-8 COM BOM.
# Execute na raiz do projeto:
# powershell -ExecutionPolicy Bypass -File .\setup-chat.ps1
# ============================================================

function W($RelativePath, $Content) {
  $full = Join-Path (Get-Location) $RelativePath
  $dir = Split-Path $full -Parent
  if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
  }

  # Os arquivos gerados pelo script ficam em UTF-8 sem BOM.
  # O próprio setup-chat.ps1 deve ser salvo com BOM.
  [System.IO.File]::WriteAllText(
    $full,
    $Content,
    (New-Object System.Text.UTF8Encoding($false))
  )
  Write-Host ("OK  " + $RelativePath) -ForegroundColor Green
}

Write-Host ""
Write-Host "=== VANTECH CHAT — instalador/reforma ===" -ForegroundColor Cyan
Write-Host ("Raiz: " + (Get-Location)) -ForegroundColor DarkGray
Write-Host ""

# ------------------------------------------------------------
# 1) SITE — widget
# ------------------------------------------------------------
W 'components/ChatWidget.tsx' @'
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { io, type Socket } from "socket.io-client";

type Msg = {
  from: "visitor" | "agent" | "system";
  text: string;
  ts: number;
};

type InitPayload = {
  history: Msg[];
  wa: boolean;
  ticket: number;
  name: string;
};

const CHAT_URL =
  process.env.NEXT_PUBLIC_CHAT_URL || "http://localhost:3001";

const COMPANY =
  process.env.NEXT_PUBLIC_CHAT_COMPANY || "Vantech";

function getSid(): string {
  try {
    let sid = localStorage.getItem("vantech_chat_sid");

    if (!sid) {
      sid = crypto.randomUUID();
      localStorage.setItem("vantech_chat_sid", sid);
    }

    return sid;
  } catch {
    return crypto.randomUUID();
  }
}

function IconChat({ close = false }: { close?: boolean }) {
  if (close) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 3v-5.2A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" strokeWidth="3" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [connected, setConnected] = useState(false);
  const [waReady, setWaReady] = useState(false);
  const [unread, setUnread] = useState(0);
  const [ticket, setTicket] = useState<number | null>(null);
  const [clientName, setClientName] = useState("");

  const socketRef = useRef<Socket | null>(null);
  const openRef = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openRef.current = open;
    if (open) setUnread(0);
  }, [open]);

  useEffect(() => {
    if (!open || socketRef.current) return;

    const socket = io(CHAT_URL, {
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      timeout: 10000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("join", { sid: getSid() });
    });

    socket.on("disconnect", () => {
      setConnected(false);
    });

    socket.on("connect_error", () => {
      setConnected(false);
    });

    socket.on("init", (data: InitPayload) => {
      setMsgs(data.history || []);
      setWaReady(Boolean(data.wa));
      setTicket(data.ticket ?? null);
      setClientName(data.name || "");
    });

    socket.on("session", (data: { ticket: number; name: string }) => {
      setTicket(data.ticket ?? null);
      setClientName(data.name || "");
    });

    socket.on("wa_status", (ready: boolean) => {
      setWaReady(Boolean(ready));
    });

    socket.on("msg", (message: Msg) => {
      setMsgs((previous) => [...previous, message]);

      if (!openRef.current && message.from === "agent") {
        setUnread((count) => count + 1);
      }
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = text.trim();

    if (!value || !socketRef.current || !connected) return;

    socketRef.current.emit("send", { text: value });
    setText("");
  }

  const statusText = !connected
    ? "Conectando..."
    : waReady
      ? "Atendimento online"
      : "Equipe indisponível no momento";

  return (
    <>
      {open && (
        <section
          aria-label="Chat de atendimento"
          className="fixed bottom-24 left-4 right-4 z-[9999] flex h-[70vh] max-h-[38rem] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-2xl sm:left-auto sm:right-6 sm:w-[390px]"
        >
          <header className="flex items-center justify-between border-b border-white/10 bg-slate-900 px-4 py-3">
            <div className="min-w-0">
              <div className="font-semibold text-white">{COMPANY}</div>

              <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-400">
                <span
                  className={`h-2 w-2 rounded-full ${
                    connected && waReady
                      ? "bg-emerald-400"
                      : connected
                        ? "bg-amber-400"
                        : "bg-slate-500"
                  }`}
                />
                <span>{statusText}</span>

                {ticket !== null && (
                  <span className="truncate">
                    · Atendimento #{ticket}
                  </span>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar chat"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <span className="block h-5 w-5">
                <IconChat close />
              </span>
            </button>
          </header>

          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
            {msgs.length === 0 && (
              <div className="mx-auto mt-8 max-w-[85%] rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm text-slate-400">
                Olá! Inicie uma conversa com a equipe da {COMPANY}.
              </div>
            )}

            {msgs.map((message, index) => (
              <div
                key={`${message.ts}-${index}`}
                className={
                  message.from === "visitor"
                    ? "ml-auto w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-br-sm bg-orange-400 px-3 py-2 text-sm text-slate-950"
                    : message.from === "agent"
                      ? "w-fit max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-bl-sm bg-slate-800 px-3 py-2 text-sm text-slate-100"
                      : "mx-auto w-fit max-w-[90%] whitespace-pre-wrap text-center text-xs text-slate-500"
                }
              >
                {message.text}
              </div>
            ))}

            {!waReady && connected && (
              <p className="pt-2 text-center text-xs text-amber-400">
                A equipe está indisponível no momento. Você ainda pode deixar
                sua mensagem.
              </p>
            )}

            <div ref={endRef} />
          </div>

          <form
            onSubmit={onSubmit}
            className="flex gap-2 border-t border-white/10 bg-slate-900 p-3"
          >
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={1000}
              disabled={!connected}
              placeholder={
                connected ? "Digite sua mensagem..." : "Conectando..."
              }
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500 focus:border-orange-400 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={!connected || !text.trim()}
              aria-label="Enviar mensagem"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-400 text-slate-950 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="block h-5 w-5">
                <IconArrow />
              </span>
            </button>
          </form>

          <a
            href="https://wa.me/5592999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="border-t border-white/10 bg-slate-900 py-2 text-center text-xs text-slate-500 transition hover:text-white"
          >
            Prefere o WhatsApp? Abrir conversa
          </a>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fechar chat" : "Abrir chat de atendimento"}
        className="fixed bottom-5 right-5 z-[9999] grid h-14 w-14 place-items-center rounded-full bg-orange-400 text-slate-950 shadow-lg shadow-orange-400/30 transition hover:scale-105"
      >
        <span className="block h-7 w-7">
          <IconChat close={open} />
        </span>

        {!open && unread > 0 && (
          <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
            {unread}
          </span>
        )}
      </button>
    </>
  );
}
'@

# ------------------------------------------------------------
# 2) SERVIDOR
# ------------------------------------------------------------
W 'chat-server/package.json' @'
{
  "name": "vantech-chat-server",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=20"
  },
  "dependencies": {
    "@itsliaa/baileys": "latest",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.21.0",
    "pino": "^9.4.5",
    "qrcode-terminal": "^0.12.0",
    "socket.io": "^4.8.1"
  }
}
'@

W 'chat-server/.env.example' @'
PORT=3001

# Origem do site. Separe varias origens por virgula.
ALLOWED_ORIGINS=http://localhost:3000

# Nome exibido no atendimento.
COMPANY_NAME=Vantech

# Numero do atendente que recebera os chamados.
# Formato: DDI + DDD + numero, somente digitos.
AGENT_NUMBERS=5592999999999

# Opcional: permite cadastrar um atendente pelo WhatsApp.
# O atendente envia: /entrar SUA_SENHA
AGENT_PIN=troque-esta-senha

# Opcional: numero da conta-ponte que sera pareada por codigo.
# Deixe vazio para usar QR.
BOT_PAIRING_NUMBER=

# Nivel de log: silent, info, warn, error
LOG_LEVEL=info
'@

W 'chat-server/.gitignore' @'
node_modules/
.env
data/
'@

W 'chat-server/server.js' @'
import "dotenv/config";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import pino from "pino";
import qrcode from "qrcode-terminal";
import * as B from "@itsliaa/baileys";

const M = {
  ...B,
  ...(B.default && typeof B.default === "object" ? B.default : {}),
};

const makeWASocket =
  typeof B.default === "function"
    ? B.default
    : M.default ?? M.makeWASocket;

const {
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = M;

if (typeof makeWASocket !== "function") {
  throw new Error("Não foi possível carregar o makeWASocket do Baileys.");
}

if (typeof useMultiFileAuthState !== "function") {
  throw new Error("Não foi possível carregar useMultiFileAuthState.");
}

const PORT = Number(process.env.PORT || 3001);

const ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "http://localhost:3000")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

const COMPANY =
  process.env.COMPANY_NAME || "Vantech";

const AGENTS = (process.env.AGENT_NUMBERS || "")
  .split(",")
  .map((value) => value.replace(/\D/g, ""))
  .filter(Boolean);

const AGENT_PIN = process.env.AGENT_PIN || "";

const PAIRING_NUMBER =
  (process.env.BOT_PAIRING_NUMBER || "").replace(/\D/g, "");

const log = pino({
  level: process.env.LOG_LEVEL || "info",
});

const DATA_DIR = path.resolve("data");
fs.mkdirSync(DATA_DIR, { recursive: true });

const STATE_FILE = path.join(DATA_DIR, "state.json");

let state = {
  counter: 0,
  sessions: {},
  msgMap: {},
  agentIds: [],
};

try {
  const loaded = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
  state = {
    ...state,
    ...loaded,
    sessions: loaded.sessions || {},
    msgMap: loaded.msgMap || {},
    agentIds: loaded.agentIds || [],
  };
} catch {
  // Primeiro uso: criaremos o estado abaixo.
}

let saveTimer = null;

function save() {
  clearTimeout(saveTimer);

  saveTimer = setTimeout(() => {
    fs.writeFile(
      STATE_FILE,
      JSON.stringify(state, null, 2),
      "utf8",
      (error) => {
        if (error) {
          log.error({ err: error.message }, "falha ao salvar estado");
        }
      },
    );
  }, 300);
}

for (const [sid, session] of Object.entries(state.sessions)) {
  if (
    Date.now() - (session.lastAt || 0) >
    30 * 24 * 60 * 60 * 1000
  ) {
    delete state.sessions[sid];
  }
}

if (!AGENTS.length) {
  log.warn(
    "AGENT_NUMBERS vazio: nenhum atendente configurado. Use /entrar SENHA.",
  );
}

function getSession(sid) {
  let session = state.sessions[sid];

  if (!session) {
    session = state.sessions[sid] = {
      id: sid,
      ticket: ++state.counter,
      name: "",
      stage: "ask_name",
      pending: [],
      tries: 0,
      greeted: false,
      agent: null,
      history: [],
      createdAt: Date.now(),
      lastAt: Date.now(),
    };

    save();
  }

  return session;
}

function findByTicket(ticket) {
  return Object.values(state.sessions).find(
    (session) => session.ticket === ticket,
  );
}

function rememberMessage(messageId, sid) {
  state.msgMap[messageId] = sid;

  const keys = Object.keys(state.msgMap);

  if (keys.length > 5000) {
    for (const key of keys.slice(0, 1000)) {
      delete state.msgMap[key];
    }
  }

  save();
}

function sameNumber(a, b) {
  if (!a || !b) return false;

  const normalize = (value) => {
    const digits = String(value).replace(/\D/g, "");
    return digits.startsWith("55") ? digits.slice(2) : digits;
  };

  const x = normalize(a);
  const y = normalize(b);

  if (!x || !y) return false;

  return (
    x.slice(0, 2) === y.slice(0, 2) &&
    x.slice(-8) === y.slice(-8)
  );
}

function allAgentIds() {
  const result = [];

  for (const id of [...AGENTS, ...state.agentIds]) {
    if (!result.some((item) => sameNumber(item, id))) {
      result.push(id);
    }
  }

  return result;
}

function isAgent(id) {
  return allAgentIds().some((agent) => sameNumber(agent, id));
}

const jidCache = new Map();

async function resolveJid(id) {
  if (!id) return id;

  const digits = String(id).replace(/\D/g, "");

  if (!digits) return id;

  if (jidCache.has(digits)) {
    return jidCache.get(digits);
  }

  let jid = `${digits}@s.whatsapp.net`;

  try {
    const result = await sock?.onWhatsApp(digits);

    if (result?.[0]?.exists && result[0].jid) {
      jid = result[0].jid;
    }
  } catch {
    // Mantem o JID padrao como fallback.
  }

  jidCache.set(digits, jid);

  return jid;
}

function agentIdOf(message) {
  const key = message.key || {};

  const candidates = [
    key.remoteJidAlt,
    key.remoteJid,
    key.participantAlt,
    key.participant,
  ].filter(Boolean);

  const phoneJid = candidates.find((jid) =>
    String(jid).endsWith("@s.whatsapp.net"),
  );

  return phoneJid
    ? phoneJid.split("@")[0].split(":")[0]
    : key.remoteJid;
}

const ioServer = {
  instance: null,
};

function pushMsg(session, from, text) {
  const message = {
    from,
    text,
    ts: Date.now(),
  };

  session.history.push(message);

  if (session.history.length > 150) {
    session.history.shift();
  }

  session.lastAt = message.ts;

  save();

  ioServer.instance?.to(session.id).emit("msg", message);

  return message;
}

function botSay(session, text) {
  return pushMsg(session, "agent", text);
}

function systemSay(session, text) {
  ioServer.instance?.to(session.id).emit("msg", {
    from: "system",
    text,
    ts: Date.now(),
  });
}

function emitSession(session) {
  ioServer.instance?.to(session.id).emit("session", {
    ticket: session.ticket,
    name: session.name,
  });
}

function cleanName(value) {
  let text = String(value || "")
    .replace(/[*_~`]/g, "")
    .trim();

  text = text.replace(
    /^(oi+|ol[aá]|opa|e a[ií]|bom dia|boa tarde|boa noite)(?:[\s,!.]+|$)/i,
    "",
  );

  text = text.replace(
    /^(meu nome (?:é|e)|me chamo|eu sou|aqui (?:é|e)(?: o| a)?|sou(?: o| a)?)\s+/i,
    "",
  );

  text = text.split(/[,.!?\n]/)[0].trim();

  const words = text.split(/\s+/).filter(Boolean);

  const blocked = /^(quero|queria|gostaria|preciso|precisava|como|quanto|qual|quais|quando|onde|voc[eê]s?|vcs?|tem|tenho|estou|pode|podem|podia|favor|obrigad[oa]|or[cç]amento|torre|obra|valor|pre[cç]o|sim|n[aã]o|ok)$/i;

  if (
    !words.length ||
    words.length > 4 ||
    text.length > 50 ||
    /\d/.test(text)
  ) {
    return null;
  }

  if (words.some((word) => blocked.test(word))) {
    return null;
  }

  return words
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase(),
    )
    .join(" ");
}

async function sendToAgents(session, text, kind) {
  if (!sock) {
    throw new Error("WhatsApp ainda não está conectado.");
  }

  let header;

  if (kind === "new") {
    header =
      `NOVO ATENDIMENTO #${session.ticket}\n` +
      `CLIENTE: ${session.name}\n\n`;
  } else if (kind === "reopen") {
    header =
      `ATENDIMENTO REABERTO #${session.ticket}\n` +
      `CLIENTE: ${session.name}\n\n`;
  } else {
    header =
      `ATENDIMENTO #${session.ticket} · ${session.name}\n\n`;
  }

  const body =
    text ||
    "(cliente acabou de se identificar, ainda sem mensagem)";

  const footer =
    kind === "msg"
      ? ""
      : "\n\nResponda marcando esta mensagem.";

  const targets = session.agent
    ? [session.agent]
    : allAgentIds();

  let delivered = 0;

  for (const target of targets) {
    try {
      const jid = await resolveJid(target);

      const sent = await sock.sendMessage(jid, {
        text: header + body + footer,
      });

      if (sent?.key?.id) {
        rememberMessage(sent.key.id, session.id);
      }

      delivered++;
    } catch (error) {
      log.error(
        { err: error?.message, target },
        "falha ao enviar atendimento ao atendente",
      );
    }
  }

  if (!delivered) {
    throw new Error("Nenhum atendente recebeu o atendimento.");
  }
}

async function activate(session, name) {
  session.name = name;
  session.stage = "active";

  const pending = [...session.pending];

  session.pending = [];

  emitSession(session);

  const body = pending.join("\n");

  if (body) {
    botSay(
      session,
      `Prazer, ${name}! Já passei sua mensagem para a equipe. Em instantes alguém responde por aqui.`,
    );
  } else {
    botSay(
      session,
      `Prazer, ${name}! Já avisei a equipe. Pode escrever sua dúvida por aqui que responderemos em instantes.`,
    );
  }

  try {
    await sendToAgents(session, body, "new");
  } catch (error) {
    systemSay(
      session,
      "Sua conversa foi registrada, mas a equipe está temporariamente indisponível. Tente novamente em instantes.",
    );

    log.error(
      { err: error?.message },
      "falha ao criar novo atendimento",
    );
  }
}

async function onVisitorMessage(session, text) {
  pushMsg(session, "visitor", text);

  if (session.stage === "ask_name") {
    const name = cleanName(text);

    if (name) {
      await activate(session, name);
      return;
    }

    session.pending = [...session.pending, text].slice(-5);
    session.tries++;

    if (session.tries >= 3) {
      await activate(session, "Visitante");
      return;
    }

    botSay(
      session,
      session.tries === 1
        ? "Anotei sua mensagem! Antes de passar para a equipe, qual é o seu nome?"
        : "Só preciso do seu nome para continuar.",
    );

    return;
  }

  if (session.stage === "closed") {
    session.ticket = ++state.counter;
    session.stage = "active";
    session.agent = null;

    save();
    emitSession(session);

    await sendToAgents(session, text, "reopen");
    return;
  }

  try {
    await sendToAgents(session, text, "msg");
  } catch (error) {
    systemSay(
      session,
      "Não consegui entregar sua mensagem à equipe agora. Tente novamente em instantes.",
    );

    log.error(
      { err: error?.message },
      "falha ao encaminhar mensagem do visitante",
    );
  }
}

function getMessageText(message) {
  let content = message?.message;

  content =
    content?.ephemeralMessage?.message ??
    content?.viewOnceMessage?.message ??
    content?.documentWithCaptionMessage?.message ??
    content;

  return {
    text:
      content?.conversation ||
      content?.extendedTextMessage?.text ||
      content?.imageMessage?.caption ||
      content?.videoMessage?.caption ||
      "",

    quotedId:
      content?.extendedTextMessage?.contextInfo?.stanzaId ||
      null,

    hasMedia: Boolean(
      content?.imageMessage ||
      content?.videoMessage ||
      content?.documentMessage ||
      content?.audioMessage ||
      content?.stickerMessage,
    ),
  };
}

function resolveTarget(quotedId, text, agentId) {
  if (quotedId && state.msgMap[quotedId]) {
    const session = state.sessions[state.msgMap[quotedId]];

    if (session) {
      return {
        session,
        body: text,
      };
    }
  }

  const ticketMatch = String(text).match(
    /^#(\d+)\s*[:\-,]?\s*([\s\S]*)$/,
  );

  if (ticketMatch) {
    const ticket = Number(ticketMatch[1]);
    const session = findByTicket(ticket);

    if (!session) {
      return {
        error: `Não achei o atendimento #${ticket}.`,
      };
    }

    return {
      session,
      body: ticketMatch[2].trim(),
    };
  }

  const mine = Object.values(state.sessions).filter(
    (session) =>
      session.stage === "active" &&
      (!session.agent || sameNumber(session.agent, agentId)),
  );

  if (mine.length === 1) {
    return {
      session: mine[0],
      body: text,
    };
  }

  if (!mine.length) {
    return {
      error: "Não há atendimento aberto no momento.",
    };
  }

  return {
    error:
      "Há mais de um atendimento aberto. Responda marcando a mensagem do cliente ou use #número texto. Exemplo: #12 Olá!",
  };
}

async function handleIncoming(message) {
  if (!message?.message || message.key?.fromMe) return;

  const remoteJid = message.key?.remoteJid;

  if (
    !remoteJid ||
    remoteJid.endsWith("@g.us") ||
    remoteJid.endsWith("@broadcast") ||
    remoteJid.endsWith("@newsletter")
  ) {
    return;
  }

  const {
    text: rawText,
    quotedId,
    hasMedia,
  } = getMessageText(message);

  const text = String(rawText || "").trim();
  const agentId = agentIdOf(message);

  const reply = (value) =>
    sock.sendMessage(remoteJid, {
      text: value,
    });

  if (
    AGENT_PIN &&
    text === `/entrar ${AGENT_PIN}`
  ) {
    if (!isAgent(agentId)) {
      state.agentIds.push(agentId);
      save();
    }

    await reply(
      "Você agora está cadastrado como atendente. Digite /ajuda para ver os comandos.",
    );

    return;
  }

  if (!isAgent(agentId)) {
    return;
  }

  if (!text) {
    if (hasMedia) {
      await reply(
        "Por enquanto o atendimento pelo site aceita apenas mensagens de texto.",
      );
    }

    return;
  }

  const command = text.match(/^\/(\w+)\s*([\s\S]*)$/);

  if (command) {
    const name = command[1].toLowerCase();
    const arg = command[2].trim();

    if (name === "ajuda") {
      await reply(
        [
          "COMANDOS DO ATENDIMENTO",
          "",
          "• Responda marcando a mensagem do atendimento.",
          "• Ou use #12 texto.",
          "• /lista — atendimentos abertos.",
          "• /assumir #12 — assume um atendimento.",
          "• /fim #12 — encerra um atendimento.",
        ].join("\n"),
      );

      return;
    }

    if (name === "lista") {
      const active = Object.values(state.sessions).filter(
        (session) => session.stage === "active",
      );

      if (!active.length) {
        await reply("Nenhum atendimento aberto.");
        return;
      }

      const lines = active.map((session) => {
        const minutes = Math.max(
          1,
          Math.round(
            (Date.now() - session.lastAt) / 60000,
          ),
        );

        const owner = session.agent
          ? ` · atendente ${session.agent}`
          : "";

        return (
          `#${session.ticket} · ${session.name} · ` +
          `há ${minutes} min${owner}`
        );
      });

      await reply(
        ["ATENDIMENTOS ABERTOS", "", ...lines].join("\n"),
      );

      return;
    }

    if (name === "fim" || name === "assumir") {
      const result = resolveTarget(quotedId, arg, agentId);

      if (result.error) {
        await reply(result.error);
        return;
      }

      const session = result.session;

      if (name === "fim") {
        session.stage = "closed";
        session.agent = null;

        save();

        botSay(
          session,
          "Atendimento encerrado. Obrigado pelo contato! Se precisar novamente, é só iniciar uma nova mensagem.",
        );

        await reply(
          `Atendimento #${session.ticket} (${session.name}) encerrado.`,
        );

        return;
      }

      session.agent = agentId;
      save();

      await reply(
        `Você assumiu o atendimento #${session.ticket} (${session.name}).`,
      );

      return;
    }

    await reply(
      "Comando não reconhecido. Digite /ajuda.",
    );

    return;
  }

  const result = resolveTarget(
    quotedId,
    text,
    agentId,
  );

  if (result.error) {
    await reply(result.error);
    return;
  }

  const session = result.session;
  const body = result.body.trim();

  if (!body) {
    await reply("Mensagem vazia.");
    return;
  }

  if (session.stage === "closed") {
    await reply(
      `O atendimento #${session.ticket} já foi encerrado.`,
    );

    return;
  }

  if (session.stage !== "active") {
    await reply(
      `O atendimento #${session.ticket} ainda não foi identificado.`,
    );

    return;
  }

  if (
    session.agent &&
    !sameNumber(session.agent, agentId)
  ) {
    await reply(
      `O atendimento #${session.ticket} já está com outro atendente. Use /assumir #${session.ticket} para assumir.`,
    );

    return;
  }

  if (!session.agent) {
    session.agent = agentId;
    save();

    const others = allAgentIds().filter(
      (agent) => !sameNumber(agent, agentId),
    );

    for (const other of others) {
      try {
        await sock.sendMessage(
          await resolveJid(other),
          {
            text:
              `Atendimento #${session.ticket} ` +
              `(${session.name}) foi assumido por +${agentId}.`,
          },
        );
      } catch {
        // Um aviso de outro atendente não deve quebrar o atendimento.
      }
    }
  }

  pushMsg(session, "agent", body);
}

let sock = null;
let waReady = false;
let reconnectTimer = null;
let startingWA = false;

async function startWA() {
  if (startingWA) return;

  startingWA = true;

  try {
    const authPath = path.join(DATA_DIR, "auth");

    const {
      state: authState,
      saveCreds,
    } = await useMultiFileAuthState(authPath);

    let version;

    try {
      const latest = await fetchLatestBaileysVersion();

      if (Array.isArray(latest?.version)) {
        version = latest.version;
      }
    } catch (error) {
      log.warn(
        { err: error?.message },
        "não foi possível consultar a versão mais recente do WhatsApp; usando o padrão do pacote",
      );
    }

    const options = {
      auth: authState,
      logger: pino({ level: "silent" }),
      browser: ["Vantech Atendimento", "Chrome", "1.0"],
      markOnlineOnConnect: false,
      syncFullHistory: false,
    };

    if (version) {
      options.version = version;
    }

    sock = makeWASocket(options);

    sock.ev.on("creds.update", saveCreds);

    if (
      PAIRING_NUMBER &&
      !authState.creds.registered
    ) {
      setTimeout(async () => {
        try {
          const code =
            await sock.requestPairingCode(
              PAIRING_NUMBER,
            );

          console.log("");
          console.log(
            "Código de pareamento:",
            code,
          );
          console.log(
            "WhatsApp > Aparelhos conectados > Conectar com número de telefone",
          );
          console.log("");
        } catch (error) {
          log.error(
            { err: error?.message },
            "falha ao solicitar código de pareamento",
          );
        }
      }, 3000);
    }

    sock.ev.on(
      "connection.update",
      ({
        connection,
        lastDisconnect,
        qr,
      }) => {
        if (qr && !PAIRING_NUMBER) {
          console.log("");
          console.log(
            "Escaneie o QR em WhatsApp > Aparelhos conectados > Conectar aparelho:",
          );
          console.log("");

          qrcode.generate(qr, {
            small: true,
          });
        }

        if (connection === "open") {
          waReady = true;

          ioServer.instance?.emit(
            "wa_status",
            true,
          );

          log.info(
            "WhatsApp conectado com sucesso.",
          );
        }

        if (connection === "close") {
          waReady = false;

          ioServer.instance?.emit(
            "wa_status",
            false,
          );

          const code =
            lastDisconnect?.error?.output
              ?.statusCode;

          if (
            code === DisconnectReason.loggedOut
          ) {
            log.error(
              "WhatsApp deslogado. Apague data/auth e conecte novamente.",
            );

            process.exit(1);
          }

          if (!reconnectTimer) {
            reconnectTimer = setTimeout(
              () => {
                reconnectTimer = null;

                startWA().catch((error) => {
                  log.error(
                    { err: error?.message },
                    "erro ao reconectar WhatsApp",
                  );
                });
              },
              3000,
            );
          }
        }
      },
    );

    sock.ev.on(
      "messages.upsert",
      ({ messages, type }) => {
        if (type !== "notify") return;

        for (const message of messages) {
          handleIncoming(message).catch(
            (error) => {
              log.error(
                { err: error?.message },
                "erro ao processar mensagem do WhatsApp",
              );
            },
          );
        }
      },
    );
  } finally {
    startingWA = false;
  }
}

const app = express();

app.use(
  cors({
    origin: ORIGINS,
  }),
);

app.get("/health", (_request, response) => {
  response.json({
    ok: true,
    wa: waReady,
    company: COMPANY,
  });
});

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: ORIGINS,
    methods: ["GET", "POST"],
  },
});

ioServer.instance = io;

io.on("connection", (socket) => {
  let sid = null;
  let lastMessageAt = 0;

  socket.on("join", (data) => {
    const id = data?.sid;

    if (
      typeof id !== "string" ||
      !/^[a-zA-Z0-9-]{16,64}$/.test(id)
    ) {
      socket.disconnect(true);
      return;
    }

    sid = id;

    socket.join(sid);

    const session = getSession(sid);

    socket.emit("init", {
      history: session.history,
      wa: waReady,
      ticket: session.ticket,
      name: session.name,
    });

    if (!session.greeted) {
      session.greeted = true;
      save();

      botSay(
        session,
        `Olá! Você está no atendimento da ${COMPANY}. Como posso te chamar?`,
      );
    }
  });

  socket.on("send", (data) => {
    if (
      !sid ||
      typeof data?.text !== "string"
    ) {
      return;
    }

    const now = Date.now();

    if (now - lastMessageAt < 700) {
      return;
    }

    lastMessageAt = now;

    const text = data.text
      .trim()
      .slice(0, 1000);

    if (!text) return;

    const session = getSession(sid);

    onVisitorMessage(session, text).catch(
      (error) => {
        log.error(
          { err: error?.message },
          "erro no fluxo do visitante",
        );

        systemSay(
          session,
          "Não consegui processar sua mensagem agora. Tente novamente em instantes.",
        );
      },
    );
  });
});

httpServer.listen(PORT, () => {
  log.info(
    `Servidor de chat em http://localhost:${PORT}`,
  );
});

startWA().catch((error) => {
  log.error(
    { err: error?.message },
    "falha ao iniciar WhatsApp",
  );

  process.exit(1);
});
'@

# ------------------------------------------------------------
# 3) .env do site
# ------------------------------------------------------------
W '.env.local.example' @'
NEXT_PUBLIC_CHAT_URL=http://localhost:3001
NEXT_PUBLIC_CHAT_COMPANY=Vantech
'@

# ------------------------------------------------------------
# 4) REMOVE INSTANCIAS ANTIGAS DO WIDGET NA page.tsx
# ------------------------------------------------------------
$pagePath = Join-Path (Get-Location) 'app/page.tsx'

if (Test-Path $pagePath) {
  $page = [System.IO.File]::ReadAllText(
    $pagePath,
    [System.Text.Encoding]::UTF8
  )

  if ($page -match 'ChatWidget') {
    $page = [regex]::Replace(
      $page,
      '(?m)^\s*import\s+ChatWidget\s+from\s+["'']@/components/ChatWidget["''];\s*\r?\n',
      ''
    )

    $page = [regex]::Replace(
      $page,
      '\s*<ChatWidget\s*/>\s*',
      "`r`n"
    )

    [System.IO.File]::WriteAllText(
      $pagePath,
      $page,
      (New-Object System.Text.UTF8Encoding($false))
    )

    Write-Host 'OK  app/page.tsx (instancia antiga do ChatWidget removida)' -ForegroundColor Green
  }
}

# ------------------------------------------------------------
# 5) INJEÇÃO DO WIDGET NO layout.tsx
# ------------------------------------------------------------
$layoutPath = Join-Path (Get-Location) 'app/layout.tsx'

if (Test-Path $layoutPath) {
  $layout = [System.IO.File]::ReadAllText(
    $layoutPath,
    [System.Text.Encoding]::UTF8
  )

  if ($layout -notmatch 'ChatWidget') {
    $importLine = 'import ChatWidget from "@/components/ChatWidget";'
    $layout = $importLine + "`r`n" + $layout

    if ($layout -match '</body>') {
      $layout = $layout -replace '</body>', "        <ChatWidget />`r`n      </body>"
      [System.IO.File]::WriteAllText(
        $layoutPath,
        $layout,
        (New-Object System.Text.UTF8Encoding($false))
      )
      Write-Host 'OK  app/layout.tsx (ChatWidget adicionado)' -ForegroundColor Green
    } else {
      Write-Host 'AVISO: nao encontrei </body> em app/layout.tsx. Adicione <ChatWidget /> manualmente.' -ForegroundColor Yellow
      [System.IO.File]::WriteAllText(
        $layoutPath,
        $layout,
        (New-Object System.Text.UTF8Encoding($false))
      )
    }
  } else {
    Write-Host 'SKIP app/layout.tsx (ChatWidget ja esta presente)' -ForegroundColor DarkYellow
  }
} else {
  Write-Host 'AVISO: app/layout.tsx nao encontrado.' -ForegroundColor Yellow
}

# ------------------------------------------------------------
# 6) package.json da raiz: socket.io-client
# ------------------------------------------------------------
$rootPackagePath = Join-Path (Get-Location) 'package.json'

if (Test-Path $rootPackagePath) {
  Write-Host ""
  Write-Host 'Instalando socket.io-client na raiz do site...' -ForegroundColor Cyan

  & npm install socket.io-client

  if ($LASTEXITCODE -ne 0) {
    throw 'npm install socket.io-client falhou.'
  }
} else {
  Write-Host 'AVISO: package.json da raiz nao encontrado.' -ForegroundColor Yellow
}

# ------------------------------------------------------------
# 7) instala dependencias do servidor
# ------------------------------------------------------------
$chatServerPath = Join-Path (Get-Location) 'chat-server'

if (Test-Path $chatServerPath) {
  Write-Host ""
  Write-Host 'Instalando dependencias do chat-server...' -ForegroundColor Cyan

  Push-Location $chatServerPath

  try {
    & npm install

    if ($LASTEXITCODE -ne 0) {
      throw 'npm install do chat-server falhou.'
    }
  }
  finally {
    Pop-Location
  }
}

# ------------------------------------------------------------
# 8) cria .env se ainda nao existir
# ------------------------------------------------------------
$envPath = Join-Path (Get-Location) 'chat-server/.env'
$envExamplePath = Join-Path (Get-Location) 'chat-server/.env.example'

if (-not (Test-Path $envPath) -and (Test-Path $envExamplePath)) {
  Copy-Item $envExamplePath $envPath
  Write-Host 'OK  chat-server/.env criado a partir do exemplo' -ForegroundColor Green
}

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host " REFORMA CONCLUIDA" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Edite: chat-server/.env"
Write-Host "   - AGENT_NUMBERS"
Write-Host "   - AGENT_PIN"
Write-Host "   - BOT_PAIRING_NUMBER (opcional)"
Write-Host ""
Write-Host "2. Opcionalmente crie na raiz o arquivo .env.local:"
Write-Host "   NEXT_PUBLIC_CHAT_URL=http://localhost:3001"
Write-Host "   NEXT_PUBLIC_CHAT_COMPANY=Vantech"
Write-Host ""
Write-Host "3. Terminal do servidor WhatsApp:"
Write-Host "   cd chat-server"
Write-Host "   npm start"
Write-Host ""
Write-Host "4. Outro terminal, site:"
Write-Host "   npm run dev"
Write-Host ""
Write-Host "5. Primeiro acesso:"
Write-Host "   escaneie o QR exibido pelo chat-server"
Write-Host ""
Write-Host "IMPORTANTE: o WhatsApp continua sendo uma ponte."
Write-Host "Cada navegador/cliente possui seu proprio SID e atendimento."
Write-Host "No WhatsApp, responda marcando a mensagem do atendimento"
Write-Host "ou use #numero texto."
Write-Host ""
