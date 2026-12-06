import { contatoOficial } from "@/lib/servicos";

// Dados gerais do site. Telefone, WhatsApp e endereço vêm de contatoOficial (lib/servicos.ts),
// para existir um único lugar com o número que recebe os contatos.
export const site = {
  name: "Vantech",
  legalName: "Vantech Engenharia Ltda.",
  url: "https://vantechdobrasil.com.br",
  tagline: "Construindo a estrutura que mantém o Brasil conectado.",
  description:
    "Engenharia civil, telecomunicações e energia: aquisição de sites, torres, infraestrutura elétrica, manutenção e obras. Atendimento em todo o Brasil.",
  whatsapp: contatoOficial.whatsapp,
  phone: contatoOficial.telefone,
  address: contatoOficial.endereco,
  hours: "Seg a Sex, 08h às 18h",

  nav: [
    { label: "Serviços", href: "/servicos" },
    { label: "Como trabalhamos", href: "#processo" },
    { label: "Sobre", href: "#sobre" },
    { label: "Atuação", href: "#atuacao" },
    { label: "Contato", href: "#contato" },
  ],

  stats: [
    { value: "10+", label: "anos de experiência" },
    { value: "500+", label: "sites e obras entregues" },
    { value: "18", label: "estados atendidos" },
    { value: "24h", label: "retorno do orçamento" },
  ],

  services: [
    { icon: "map", title: "Aquisição de sites", text: "Prospecção, análise e negociação de áreas estratégicas para implantação de infraestrutura." },
    { icon: "clipboard", title: "Vistorias técnicas", text: "TSSR, SCI, pré-Comar e Comar definitivo, com relatório completo e rastreável." },
    { icon: "bolt", title: "Infraestrutura elétrica", text: "Obras elétricas em alta e baixa tensão, quadros, aterramento e SPDA." },
    { icon: "tower", title: "Torres e verticalidades", text: "Construção, montagem e instalação de torres, postes e estruturas verticais." },
    { icon: "wrench", title: "Preventiva e zeladoria", text: "Manutenção programada, vistorias de auditoria e relatórios fotográficos periódicos." },
    { icon: "hardhat", title: "Construção civil", text: "Fundações, estruturas, obras e reformas, inclusive condominiais e comerciais." },
    { icon: "grid", title: "Instalações especializadas", text: "Antenas, lançamento de cabos, ajustes de azimute e adequações de rede." },
    { icon: "bolt", title: "Redes de energia", text: "Construção de estações e redes de distribuição de energia elétrica." },
  ],

  steps: [
    { title: "Diagnóstico", text: "Entendemos o escopo, visitamos o local e levantamos riscos, prazos e requisitos técnicos." },
    { title: "Projeto e planejamento", text: "Cronograma, equipe, materiais e documentação definidos antes de qualquer obra começar." },
    { title: "Execução", text: "Equipe própria, normas de segurança em dia e acompanhamento com relatório fotográfico." },
    { title: "Entrega e pós-obra", text: "Vistoria final, documentação completa e suporte para manutenção preventiva." },
  ],

  differentials: [
    { icon: "shield", title: "Segurança em primeiro lugar", text: "Equipe treinada em NR-35 e NR-10, com EPIs, procedimentos e checklists em toda operação." },
    { icon: "clock", title: "Prazo que se cumpre", text: "Planejamento realista, acompanhamento semanal e comunicação clara durante a obra." },
    { icon: "camera", title: "Transparência total", text: "Relatórios fotográficos e documentação técnica entregues a cada etapa." },
    { icon: "users", title: "Equipe qualificada", text: "Engenheiros, técnicos e encarregados com experiência real em campo." },
  ],

  culture: [
    { title: "Missão", text: "Entregar soluções de infraestrutura ágeis, seguras e de alto valor para nossos clientes." },
    { title: "Visão", text: "Ser referência nacional em infraestrutura e telecom, crescendo de forma sustentável." },
    { title: "Valores", text: "Qualidade, segurança, dinamismo e confiabilidade em tudo que fazemos." },
  ],

  regions: [
    { name: "Norte", places: "AM, PA, AP, RO, AC, RR, TO" },
    { name: "Nordeste", places: "MA, PI, CE, RN, PB, PE, BA" },
    { name: "Centro-Oeste", places: "DF, MT, MS, GO" },
    { name: "Sudeste", places: "SP, RJ, MG, ES" },
    { name: "Sul", places: "PR, SC, RS" },
  ],

  faq: [
    { q: "Vocês atendem fora do Amazonas?", a: "Sim. Atuamos em todas as regiões do Brasil, com equipes que se deslocam até o local da obra." },
    { q: "Como funciona o orçamento?", a: "Você descreve a demanda pelo formulário ou WhatsApp, fazemos o levantamento técnico e retornamos com proposta em até 24 horas úteis." },
    { q: "Vocês fazem manutenção contínua ou só obras?", a: "Os dois. Além de obras novas, temos contratos de manutenção preventiva e zeladoria com relatórios periódicos." },
    { q: "Quais documentos e certificações a equipe possui?", a: "Nossa equipe atua com treinamentos de NR-35 (altura) e NR-10 (elétrica) em dia. A documentação completa é enviada junto à proposta." },
    { q: "Posso contratar só uma etapa, como vistoria?", a: "Pode. Cada serviço pode ser contratado de forma independente ou como parte de um projeto completo." },
  ],
};

// Link do WhatsApp com mensagem pronta.
export const waLink = (msg: string) =>
  `https://wa.me/${contatoOficial.whatsapp}?text=${encodeURIComponent(msg)}`;
