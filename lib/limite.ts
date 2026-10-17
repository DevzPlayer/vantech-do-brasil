// Limite simples de tentativas de login (em memoria, por IP e por usuario).
// Com varios servidores ou reinicios o contador zera; para producao grande use Redis.
type Reg = { n: number; ate: number };
const mapa = new Map<string, Reg>();

const JANELA = 15 * 60 * 1000;
const MAX = 5;

function limpar() {
  const agora = Date.now();
  for (const [k, v] of mapa) if (v.ate < agora) mapa.delete(k);
}

export function bloqueado(chaves: string[]): number {
  limpar();
  let maior = 0;
  for (const k of chaves) {
    const r = mapa.get(k);
    if (r && r.n >= MAX) maior = Math.max(maior, r.ate - Date.now());
  }
  return maior; // ms restantes (0 = liberado)
}

export function falhou(chaves: string[]) {
  const agora = Date.now();
  for (const k of chaves) {
    const r = mapa.get(k);
    if (!r || r.ate < agora) mapa.set(k, { n: 1, ate: agora + JANELA });
    else r.n++;
  }
}

export function sucesso(chaves: string[]) {
  for (const k of chaves) mapa.delete(k);
}
