import "dotenv/config";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import pino from "pino";
import qrcode from "qrcode-terminal";
import * as B from "@itsliaaa/baileys";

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

// libsignal imprime sessoes inteiras no console (sincrono e pesado) e
// atrasa o processamento. Filtra so esse ruido.
const NOISE =
  /^(Closing session|Closing open session|Session error|Failed to decrypt|Removing old closed session|Migrating session|Opening session|Decrypted message)/;

for (const method of ["log", "info", "warn", "error"]) {
  const original = console[method].bind(console);

  console[method] = (...args) => {
    const first = args[0];

    if (typeof first === "string" && NOISE.test(first)) return;
    if (first instanceof Error && /Bad MAC/.test(first.message)) return;

    original(...args);
  };
}

const PORT = Number(process.env.PORT || 3001);

const ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "http://localhost:6600,http://localhost:3000")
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
  msgText: {},
  lastBy: {},
};

try {
  const loaded = JSON.parse(fs.readFileSync(STATE_FILE, "utf8"));
  state = {
    ...state,
    ...loaded,
    sessions: loaded.sessions || {},
    msgMap: loaded.msgMap || {},
    agentIds: loaded.agentIds || [],
    msgText: loaded.msgText || {},
    lastBy: loaded.lastBy || {},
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

function rememberMessage(messageId, sid, text) {
  state.msgMap[messageId] = sid;

  if (text) {
    state.msgText[messageId] = String(text).slice(0, 200);
  }

  const keys = Object.keys(state.msgMap);

  if (keys.length > 5000) {
    for (const key of keys.slice(0, 1000)) {
      delete state.msgMap[key];
      delete state.msgText[key];
    }
  }

  save();
}

// Guarda qual foi a ultima conversa de cada atendente,
// para ele poder responder sem citar a mensagem.
function setLast(agentId, sid) {
  const digits = String(agentId).replace(/\D/g, "");

  if (!digits) return;

  for (const key of Object.keys(state.lastBy)) {
    if (sameNumber(key, digits)) delete state.lastBy[key];
  }

  state.lastBy[digits] = sid;
}

function getLast(agentId) {
  for (const [key, sid] of Object.entries(state.lastBy)) {
    if (sameNumber(key, agentId)) return state.sessions[sid];
  }

  return null;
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
const sentStore = new Map();
const lidToNumber = new Map();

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

    // Guarda o LID do atendente para reconhecer as respostas dele.
    const lidValue = result?.[0]?.lid;

    if (lidValue) {
      lidToNumber.set(String(lidValue).split("@")[0].split(":")[0], digits);
    }
  } catch {
    // Mantem o JID padrao como fallback.
  }

  jidCache.set(digits, jid);

  return jid;
}

async function agentIdOf(message) {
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

  if (phoneJid) {
    return phoneJid.split("@")[0].split(":")[0];
  }

  const lid = candidates.find((jid) =>
    String(jid).endsWith("@lid"),
  );

  if (lid) {
    const known = lidToNumber.get(lid.split("@")[0].split(":")[0]);

    if (known) return known;

    try {
      const mapped =
        await sock?.signalRepository?.lidMapping?.getPNForLID(lid);

      if (mapped) {
        return String(mapped).split("@")[0].split(":")[0];
      }
    } catch {
      // Sem mapeamento: cai no fallback abaixo.
    }
  }

  return key.remoteJid;
}

const ioServer = {
  instance: null,
};

let msgSeq = 0;
const newId = () => `${Date.now().toString(36)}-${++msgSeq}`;

const typingTimers = new Map();

function setTyping(session, on) {
  clearTimeout(typingTimers.get(session.id));

  ioServer.instance?.to(session.id).emit("typing", Boolean(on));

  if (on) {
    typingTimers.set(
      session.id,
      setTimeout(() => {
        ioServer.instance?.to(session.id).emit("typing", false);
      }, 8000),
    );
  }
}

function pushMsg(session, from, text, quote) {
  if (from === "agent") setTyping(session, false);

  const message = {
    id: newId(),
    from,
    text,
    ts: Date.now(),
  };

  if (quote) message.quote = quote;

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
    id: newId(),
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

// ---------- Formatação das mensagens no WhatsApp ----------
const LINHA = "━━━━━━━━━━━━━━━━";

function quando(ts = Date.now()) {
  const d = new Date(ts);
  const data = d.toLocaleDateString("pt-BR", {
    timeZone: "America/Manaus",
    day: "2-digit",
    month: "2-digit",
  });
  const hora = d.toLocaleTimeString("pt-BR", {
    timeZone: "America/Manaus",
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${data} às ${hora}`;
}

function haQuanto(ts) {
  const min = Math.max(1, Math.round((Date.now() - (ts || Date.now())) / 60000));
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h`;
  return `${Math.floor(h / 24)} d`;
}

const NOMES_PAGINA = {
  "/": "Início",
  "/servicos": "Serviços",
  "/clientes": "Clientes",
  "/quem-somos": "Quem somos",
};

function nomePagina(page) {
  if (!page) return "Site";
  return NOMES_PAGINA[page] ? `${NOMES_PAGINA[page]} (${page})` : page;
}

function formatarAtendimento(session, text, kind) {
  if (kind === "msg") {
    return `💬 *#${session.ticket} · ${session.name}*\n\n${text}`;
  }

  const titulo =
    kind === "reopen"
      ? `🔄 *ATENDIMENTO REABERTO #${session.ticket}*`
      : `🔔 *NOVO ATENDIMENTO #${session.ticket}*`;

  const mensagem = text
    ? `💬 *Mensagem:*\n${text}`
    : "💬 _O cliente ainda não escreveu a dúvida. Você pode puxar a conversa._";

  return [
    titulo,
    LINHA,
    `👤 *Cliente:* ${session.name}`,
    `🕒 *Início:* ${quando(session.createdAt)}`,
    `🌐 *Página:* ${nomePagina(session.page)}`,
    LINHA,
    mensagem,
    "",
    "↩️ _Responda *marcando esta mensagem* para falar com o cliente._",
    "_Comandos: /ajuda_",
  ].join("\n");
}

async function sendToAgents(session, text, kind) {
  if (!sock) {
    throw new Error("WhatsApp ainda não está conectado.");
  }

  const conteudo = formatarAtendimento(session, text, kind);

  const targets = session.agent
    ? [session.agent]
    : allAgentIds();

  let delivered = 0;

  for (const target of targets) {
    try {
      const jid = await resolveJid(target);

      const sent = await sock.sendMessage(jid, {
        text: conteudo,
      });

      console.log("[OUT] ->", jid, "id=", sent?.key?.id);

      if (sent?.key?.id) {
        rememberMessage(sent.key.id, session.id, text);
      }

      setLast(target, session.id);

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

  // So confirma ao visitante depois que a equipe realmente recebeu.
  try {
    await sendToAgents(session, body, "new");

    botSay(
      session,
      body
        ? `Prazer, ${name}! Já passei sua mensagem para a equipe. Em instantes alguém responde por aqui.`
        : `Prazer, ${name}! Já avisei a equipe. Pode escrever sua dúvida por aqui que responderemos em instantes.`,
    );
  } catch (error) {
    botSay(
      session,
      `Prazer, ${name}! Sua conversa foi registrada, mas a equipe está temporariamente indisponível por aqui. Se for urgente, use o botão do WhatsApp.`,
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
        quote: state.msgText[quotedId] || null,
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
        error: `🔎 Não achei o atendimento *#${ticket}*. Veja os abertos com */lista*.`,
      };
    }

    return {
      session,
      body: ticketMatch[2].trim(),
    };
  }

  // Sem citar e sem #numero: vai para a ultima conversa do atendente.
  const last = getLast(agentId);

  if (last && last.stage === "active") {
    return {
      session: last,
      body: text,
      implicit: true,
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
      error: "📭 Não há atendimento aberto no momento.",
    };
  }

  return {
    error:
      "⚠️ Há mais de um atendimento aberto.\nMarque a mensagem do cliente ou use *#número texto*.\nExemplo: _#12 Olá!_",
  };
}

const seenIds = new Set();

function alreadySeen(id) {
  if (!id) return false;
  if (seenIds.has(id)) return true;

  seenIds.add(id);

  if (seenIds.size > 2000) {
    seenIds.delete(seenIds.values().next().value);
  }

  return false;
}

const subscribed = new Set();

function subscribePresence(jid) {
  if (!jid || subscribed.has(jid)) return;

  subscribed.add(jid);

  sock?.presenceSubscribe(jid).catch(() => {
    subscribed.delete(jid);
  });
}

async function handleIncoming(message) {
  if (!message?.message || message.key?.fromMe) return;

  if (alreadySeen(message.key?.id)) return;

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
  const agentId = await agentIdOf(message);

  if (isAgent(agentId)) console.log(
    "[IN]",
    remoteJid,
    "->",
    agentId,
    "agent=",
    isAgent(agentId),
    "quoted=",
    quotedId,
    "text=",
    text.slice(0, 30),
  );

  // Fallback LID: quem cita uma mensagem que NOS enviamos a um atendente
  // so pode ser esse atendente. Aprende o id automaticamente.
  if (
    !isAgent(agentId) &&
    quotedId &&
    state.msgMap[quotedId] &&
    !text.startsWith("/entrar")
  ) {
    state.agentIds.push(agentId);
    save();
    log.info({ agentId }, "atendente aprendido via resposta citada");
  }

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
      "✅ *Cadastro feito!*\nVocê agora recebe os atendimentos do site.\n\nDigite */ajuda* para ver os comandos.",
    );

    return;
  }

  if (!isAgent(agentId)) {
    return;
  }

  subscribePresence(remoteJid);

  if (!text) {
    if (hasMedia) {
      await reply(
        "⚠️ O chat do site aceita só *texto* por enquanto. Escreva a resposta em mensagem de texto.",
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
          "📖 *COMANDOS DO ATENDIMENTO*",
          LINHA,
          "↩️ *Responder um cliente*",
          "Marque (responda) a mensagem do atendimento e escreva.",
          "Ou comece com o número: _#12 Olá, tudo bem?_",
          "",
          "📋 */lista* — atendimentos abertos",
          "🙋 */assumir #12* — fica com o atendimento",
          "✅ */fim #12* — encerra o atendimento",
          "📖 */ajuda* — mostra esta lista",
          LINHA,
          "_Dica: ao marcar a mensagem do cliente não é preciso o #número._",
        ].join("\n"),
      );

      return;
    }

    if (name === "lista") {
      const active = Object.values(state.sessions).filter(
        (session) => session.stage === "active",
      );

      if (!active.length) {
        await reply("📭 Nenhum atendimento aberto no momento.");
        return;
      }

      const lines = active.map((session) => {
        const owner = session.agent
          ? `🙋 com +${String(session.agent).split("@")[0]}`
          : "⏳ sem atendente";

        return (
          `*#${session.ticket} · ${session.name}*\n` +
          `   🕒 última mensagem há ${haQuanto(session.lastAt)} · ${owner}`
        );
      });

      await reply(
        [
          `📋 *ATENDIMENTOS ABERTOS (${active.length})*`,
          LINHA,
          ...lines,
          LINHA,
          "_Para responder: #número texto_",
        ].join("\n"),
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
          `✅ Atendimento *#${session.ticket}* (${session.name}) encerrado.`,
        );

        return;
      }

      session.agent = agentId;
      save();

      await reply(
        `🙋 Você assumiu o atendimento *#${session.ticket}* (${session.name}).`,
      );

      return;
    }

    await reply(
      "❓ Comando não reconhecido. Digite */ajuda* para ver os comandos.",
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
    await reply("⚠️ Mensagem vazia.");
    return;
  }

  if (session.stage === "closed") {
    await reply(
      `🔒 O atendimento *#${session.ticket}* já foi encerrado. Se o cliente escrever de novo, ele é reaberto.`,
    );

    return;
  }

  if (session.stage !== "active") {
    await reply(
      `⏳ O cliente do atendimento *#${session.ticket}* ainda não informou o nome.`,
    );

    return;
  }

  if (
    session.agent &&
    !sameNumber(session.agent, agentId)
  ) {
    await reply(
      `🙋 O atendimento *#${session.ticket}* já está com outro atendente.\nUse */assumir #${session.ticket}* para ficar com ele.`,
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
              `ℹ️ O atendimento *#${session.ticket}* (${session.name}) ` +
              `foi assumido por +${String(agentId).split("@")[0]}.`,
          },
        );
      } catch {
        // Um aviso de outro atendente não deve quebrar o atendimento.
      }
    }
  }

  setLast(agentId, session.id);

  pushMsg(session, "agent", body, result.quote || null);

  // Reação ✅ na mensagem do atendente: confirma que chegou ao chat do site.
  sock
    .sendMessage(remoteJid, { react: { text: "✅", key: message.key } })
    .catch(() => {});

  if (result.implicit) {
    const open = Object.values(state.sessions).filter(
      (item) => item.stage === "active",
    ).length;

    if (open > 1) {
      await reply(
        `➡️ Enviado para *#${session.ticket}* (${session.name}).\n_Para outro cliente, marque a mensagem dele ou use #número._`,
      );
    }
  }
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
      // O pareamento por codigo so funciona com um navegador que o WhatsApp reconhece.
      browser: B.Browsers?.ubuntu?.("Chrome") ?? ["Ubuntu", "Chrome", "22.04.4"],
      markOnlineOnConnect: false,
      syncFullHistory: false,
      shouldSyncHistoryMessage: () => false,
      generateHighQualityLinkPreview: false,
      fireInitQueries: false,
      // Necessario para reenviar quando o celular pede de novo
      // (sem isso fica "Aguardando mensagem" para sempre).
      getMessage: async (key) => sentStore.get(key?.id),
      // Nao decifra grupos, status e canais: so atrasa e gera Bad MAC.
      shouldIgnoreJid: (jid) =>
        typeof jid === "string" &&
        (jid.endsWith("@g.us") ||
          jid.endsWith("@broadcast") ||
          jid.endsWith("@newsletter")),
    };

    if (version) {
      options.version = version;
    }

    sock = makeWASocket(options);

    const rawSend = sock.sendMessage.bind(sock);

    sock.sendMessage = async (...args) => {
      const result = await rawSend(...args);

      if (result?.key?.id && result.message) {
        sentStore.set(result.key.id, result.message);

        if (sentStore.size > 3000) {
          sentStore.delete(sentStore.keys().next().value);
        }
      }

      return result;
    };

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

          sock.sendPresenceUpdate("available").catch(() => {});

          for (const agent of allAgentIds()) {
            resolveJid(agent)
              .then((jid) => subscribePresence(jid))
              .catch(() => {});
          }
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

    sock.ev.on("presence.update", ({ presences }) => {
      for (const [jid, info] of Object.entries(presences || {})) {
        const key = String(jid).split("@")[0].split(":")[0];
        const number = lidToNumber.get(key) || key;

        const agent = isAgent(number)
          ? number
          : isAgent(key)
            ? key
            : null;

        if (!agent) continue;

        const session = getLast(agent);

        if (!session || session.stage !== "active") continue;

        const presence = info?.lastKnownPresence;

        setTyping(
          session,
          presence === "composing" || presence === "recording",
        );
      }
    });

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
  console.log(
    "[SITE] conectou",
    socket.id,
    "origin=",
    socket.handshake.headers.origin || "-",
    "transport=",
    socket.conn.transport.name,
  );

  socket.on("disconnect", (reason) => {
    console.log("[SITE] saiu", socket.id, reason);
  });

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

    const page =
      typeof data?.page === "string" && /^\/[\w\-/]{0,80}$/.test(data.page)
        ? data.page
        : null;

    console.log("[SITE] join", sid.slice(0, 8));

    socket.join(sid);

    const session = getSession(sid);

    if (page && session.page !== page) {
      session.page = page;
      save();
    }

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

    console.log("[SITE] msg", sid.slice(0, 8), text.slice(0, 40));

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