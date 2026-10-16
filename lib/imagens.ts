// Fotos do site (MVP: fotos de referencia, marcadas como ilustrativas).
// Troque pelas fotos reais da Vantech e tire "ilustrativa: true".

export type FotoInfo = {
  src: string; // ex.: "/fotos/hero.jpg"
  alt: string; // descricao para leitores de tela
  position?: string; // ponto focal, ex.: "center 30%"
  ilustrativa?: boolean;
} | null;

export const fotos: Record<"hero" | "processo" | "contato", FotoInfo> = {
  hero: { src: "/fotos/hero.webp", alt: "Torre de telecomunicações", ilustrativa: true },
  processo: { src: "/fotos/processo.webp", alt: "Equipe técnica em campo", ilustrativa: true },
  contato: { src: "/fotos/contato.jpg", alt: "Infraestrutura de telecomunicações", ilustrativa: true },
};

// Foto por servico (chave = id do servico em lib/servicos.ts).
export const fotosServicos: Record<string, FotoInfo> = {
  "infraestrutura-completa": { src: "/fotos/servico-infraestrutura-completa.jpg", alt: "Obra de infraestrutura", ilustrativa: true },
  "instalacoes-especializadas": { src: "/fotos/servico-instalacoes-especializadas.jpg", alt: "Instalação de antenas em torre", ilustrativa: true },
  "preventiva-e-zeladoria": { src: "/fotos/servico-preventiva-e-zeladoria.jpg", alt: "Manutenção preventiva", ilustrativa: true },
  "vistorias-especializadas": { src: "/fotos/servico-vistorias-especializadas.webp", alt: "Vistoria técnica em estrutura", ilustrativa: true },
  "construcao-civil": { src: "/fotos/servico-construcao-civil.webp", alt: "Obra civil e fundações", ilustrativa: true },
};
