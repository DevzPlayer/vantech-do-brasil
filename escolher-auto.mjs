// Escolhe fotos automaticamente na API de imagens e preenche o site.
// Uso (na pasta do site):  node escolher-auto.mjs            -> melhor escolha
//                          node escolher-auto.mjs 2          -> outra variacao (2, 3, 4...)
// Variaveis: API=http://192.168.0.133:8765  (padrao)
import fs from "node:fs";
import path from "node:path";

const API = (process.env.API || "http://192.168.0.133:8765").replace(/\/$/, "");
const SEED = Number(process.argv[2] || 1);
const OUT_DIR = path.resolve("public", "fotos");
const TS_FILE = path.resolve("lib", "imagens.ts");

// Lugares do site (ordem de prioridade) e texto alternativo.
const SLOTS = [
  { key: "hero", alt: "Torre de telecomunicações", wide: true },
  { key: "s:infraestrutura-completa", alt: "Obra de infraestrutura" },
  { key: "s:instalacoes-especializadas", alt: "Instalação de antenas em torre" },
  { key: "s:preventiva-e-zeladoria", alt: "Manutenção preventiva" },
  { key: "contato", alt: "Infraestrutura de telecomunicações" },
  { key: "processo", alt: "Equipe técnica em campo" },
  { key: "s:vistorias-especializadas", alt: "Vistoria técnica em estrutura" },
  { key: "s:construcao-civil", alt: "Obra civil e fundações" },
  { key: "s:verticalidades", alt: "Estrutura vertical" },
  { key: "s:redes-de-energia", alt: "Rede de energia elétrica" },
  { key: "s:aquisicao-de-sites", alt: "Levantamento de local para instalação" },
];

// ---------- leitura de dimensoes (sem dependencias) ----------
function dims(buf) {
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), t: "png" };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m === 0xff) { i++; continue; }
      if ((m >= 0xc0 && m <= 0xcf) && ![0xc4, 0xc8, 0xcc].includes(m)) {
        return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7), t: "jpg" };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return null;
  }
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const k = buf.toString("ascii", 12, 16);
    if (k === "VP8X") return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3), t: "webp" };
    if (k === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff, t: "webp" };
    if (k === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1, t: "webp" };
    }
  }
  return null;
}

async function cabecalho(url, max = 262144) {
  const r = await fetch(url, { headers: { Range: `bytes=0-${max - 1}` } });
  if (!r.ok && r.status !== 206) throw new Error("HTTP " + r.status);
  const total = Number((r.headers.get("content-range") || "").split("/")[1] || r.headers.get("content-length") || 0);
  const chunks = []; let n = 0;
  const rd = r.body.getReader();
  while (n < max) {
    const { done, value } = await rd.read();
    if (done) break;
    chunks.push(value); n += value.length;
  }
  try { await rd.cancel(); } catch {}
  return { buf: Buffer.concat(chunks), total };
}

async function pool(items, n, fn) {
  let i = 0, feitos = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) {
      const it = items[i++];
      try { await fn(it); } catch {}
      feitos++;
      if (feitos % 50 === 0) process.stdout.write(`  analisadas ${feitos}/${items.length}\r`);
    }
  }));
  process.stdout.write("\n");
}

const pastaDe = (it) => { const p = it.id.split("/"); return p.length > 2 ? p[1] : "(sem pasta)"; };

// ---------- principal ----------
console.log("Lendo lista em", API);
const lista = (await (await fetch(API + "/api/imagens")).json()).imagens || [];
console.log(lista.length, "imagens. Analisando tamanhos...");

const cand = [];
await pool(lista, 8, async (it) => {
  const { buf, total } = await cabecalho(API + encodeURI(it.url));
  const d = dims(buf);
  if (!d || !total) return;
  cand.push({ ...it, ...d, total, pasta: pastaDe(it) });
});

const bom = cand.filter((c) => {
  const ratio = c.w / c.h;
  return c.w >= 1100 && c.h >= 650 && ratio >= 1.3 && ratio <= 2.2 && c.total >= 70_000 && c.total <= 9_000_000;
});
for (const c of bom) {
  const bpp = (c.total * 8) / (c.w * c.h); // fotos tem mais "detalhe" por pixel que logos/banners
  const f = c.t === "png" ? Math.min(bpp, 6) / 6 : Math.min(bpp, 3) / 3;
  c.score = Math.min(c.w, 2400) * Math.min(c.h, 1400) * Math.max(f, 0.05);
}
// remove duplicatas (mesmo tamanho em bytes + dimensoes)
const vistos = new Set();
const unicas = bom.sort((a, b) => b.score - a.score).filter((c) => {
  const k = `${c.total}-${c.w}x${c.h}`;
  if (vistos.has(k)) return false;
  vistos.add(k); return true;
});
console.log(`${cand.length} legiveis, ${unicas.length} servem como foto de destaque.`);
if (unicas.length < 3) { console.error("Poucas imagens adequadas. Veja a API."); process.exit(1); }

// variacao por "seed": pega do topo, saltando de forma deterministica; max 4 por pasta
const pool40 = unicas.slice(0, 60);
const passo = Math.max(1, SEED);
const ordem = pool40.map((c, i) => ({ c, k: (i * passo * 7 + SEED) % pool40.length })).sort((a, b) => a.k - b.k).map((x) => x.c);
const porPasta = {};
const escolhidas = [];
for (const c of (SEED === 1 ? pool40 : ordem)) {
  porPasta[c.pasta] = porPasta[c.pasta] || 0;
  if (porPasta[c.pasta] >= 4) continue;
  porPasta[c.pasta]++; escolhidas.push(c);
  if (escolhidas.length >= SLOTS.length + 2) break;
}
// hero: a mais larga entre as escolhidas
escolhidas.sort((a, b) => b.w / b.h - a.w / a.h);
const heroIdx = escolhidas.findIndex((c) => c.w / c.h >= 1.55) >= 0 ? escolhidas.findIndex((c) => c.w / c.h >= 1.55) : 0;
const hero = escolhidas.splice(heroIdx, 1)[0];
escolhidas.sort((a, b) => b.score - a.score);
const atrib = [hero, ...escolhidas].slice(0, SLOTS.length);

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const f of fs.readdirSync(OUT_DIR)) if (/^(hero|processo|contato|servico-)/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f));

const arquivos = {};
const resumo = [];
for (let i = 0; i < SLOTS.length; i++) {
  const s = SLOTS[i], c = atrib[i];
  if (!c) continue;
  const nome = (s.key.startsWith("s:") ? "servico-" + s.key.slice(2) : s.key) + "." + c.t;
  const r = await fetch(API + encodeURI(c.url));
  fs.writeFileSync(path.join(OUT_DIR, nome), Buffer.from(await r.arrayBuffer()));
  arquivos[s.key] = nome;
  resumo.push(`${s.key.padEnd(30)} ${nome.padEnd(46)} ${c.w}x${c.h}  ${(c.total / 1024) | 0} KB  [${c.pasta}]`);
}

const obj = (k, alt) => `{ src: "/fotos/${arquivos[k]}", alt: "${alt}", ilustrativa: true }`;
const top = ["hero", "processo", "contato"].map((k) => `  ${k}: ${arquivos[k] ? obj(k, SLOTS.find((s) => s.key === k).alt) : "null"},`).join("\n");
const serv = SLOTS.filter((s) => s.key.startsWith("s:") && arquivos[s.key])
  .map((s) => `  "${s.key.slice(2)}": ${obj(s.key, s.alt)},`).join("\n");

fs.mkdirSync(path.dirname(TS_FILE), { recursive: true });
fs.writeFileSync(TS_FILE, `// Fotos do site (MVP: fotos de referencia, marcadas como ilustrativas).
// Troque pelas fotos reais da Vantech e tire "ilustrativa: true".

export type FotoInfo = {
  src: string; // ex.: "/fotos/hero.jpg"
  alt: string; // descricao para leitores de tela
  position?: string; // ponto focal, ex.: "center 30%"
  ilustrativa?: boolean;
} | null;

export const fotos: Record<"hero" | "processo" | "contato", FotoInfo> = {
${top}
};

// Foto por servico (chave = id do servico em lib/servicos.ts).
export const fotosServicos: Record<string, FotoInfo> = {
${serv}
};
`, "utf8");

console.log("\nEscolhidas (variacao " + SEED + "):\n" + resumo.join("\n"));
console.log("\nPronto. Recarregue o site. Para outra variacao: node escolher-auto.mjs " + (SEED + 1));
