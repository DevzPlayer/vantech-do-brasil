// Clientes exibidos na página /clientes.
// Os logos ficam em public/clientes/ (arquivo = campo "logo", sem a pasta public).
// Para incluir um cliente novo: coloque o logo em public/clientes/ e adicione uma linha aqui.
// Confirme com cada empresa a autorização para usar o logo no site antes de publicar.

export type Cliente = {
  nome: string;
  logo: string;
  largura: number; // dimensões reais do arquivo, usadas pelo next/image
  altura: number;
};

export const clientes: Cliente[] = [
  { nome: "American Tower", logo: "/clientes/american-tower.png", largura: 1280, altura: 589 },
  { nome: "SBA", logo: "/clientes/sba.png", largura: 1600, altura: 513 },
  { nome: "Winity Telecom", logo: "/clientes/winity-telecom.png", largura: 1140, altura: 512 },
  { nome: "QMC Telecom", logo: "/clientes/qmc-telecom.png", largura: 1024, altura: 427 },
  { nome: "SIAE Microelettronica", logo: "/clientes/siae-microelettronica.png", largura: 1000, altura: 500 },
  { nome: "SITES", logo: "/clientes/sites.png", largura: 200, altura: 200 },
  { nome: "Highline", logo: "/clientes/highline.png", largura: 200, altura: 160 },
];