// Conteúdo da página /servicos.
// "informado" = o serviço como a Vantech definiu para o site.
// "explicacao", "aplicacoes" e "beneficios" = explicações técnicas GERAIS do tipo de serviço,
// escritas de forma original (não são promessas nem dados da empresa).
// "confirmar" = pontos que ainda precisam ser confirmados com a Vantech antes de publicar.

export type Categoria = {
  id: string;
  titulo: string;
  descricao: string;
};

export type Servico = {
  id: string;
  categoria: string;
  icon: string;
  titulo: string;
  resumo: string;
  informado: string[];
  explicacao: string;
  aplicacoes: string[];
  beneficios: string[];
  confirmar?: string;
  destaque?: boolean; // cartao grande, com foto, na grade de servicos
};

export const categorias: Categoria[] = [
  {
    id: "implantacao",
    titulo: "Implantação",
    descricao: "Construção de novos sites e de sites compartilhados.",
  },
  {
    id: "estruturas",
    titulo: "Estruturas metálicas",
    descricao: "Reforço, montagem, pintura e alteamento de estruturas verticais.",
  },
  {
    id: "acessos",
    titulo: "Acessos e faixa de servidão",
    descricao: "Vias de acesso aos sites e conservação da faixa de servidão.",
  },
  {
    id: "eletrica",
    titulo: "Elétrica",
    descricao: "Instalações e manutenção elétrica de média e baixa tensão.",
  },
  {
    id: "vistorias",
    titulo: "Vistorias e laudos",
    descricao: "Levantamento técnico do local e laudos de proteção contra descargas atmosféricas.",
  },
  {
    id: "manutencao",
    titulo: "Manutenção",
    descricao: "Rotina preventiva, reparos corretivos e zeladoria dos sites.",
  },
];

export const servicos: Servico[] = [
  {
    id: "implantacao-new-sites",
    destaque: true,
    categoria: "implantacao",
    icon: "tower",
    titulo: "Implantação de new sites",
    resumo: "Construção de novos sites, do terreno à estrutura pronta para receber equipamentos.",
    informado: ["Implantação de new sites."],
    explicacao:
      "Um new site é um local novo, construído do zero para receber infraestrutura de telecomunicações. A implantação reúne várias etapas: preparação do terreno, fundação, montagem da estrutura vertical, cercamento, aterramento e alimentação elétrica. Quando essas etapas são bem coordenadas, o site fica pronto no prazo e preparado para a instalação dos equipamentos.",
    aplicacoes: [
      "Expansão de cobertura em regiões com pouca ou nenhuma infraestrutura",
      "Substituição de locais que deixaram de ser viáveis",
      "Novos pontos para ampliar capacidade de rede",
    ],
    beneficios: [
      "Site construído conforme o projeto e as normas aplicáveis",
      "Etapas civis, metálicas e elétricas coordenadas",
    ],
    confirmar:
      "Confirmar o escopo incluído (fundação, torre, cercamento, energia) e se a prospecção do terreno faz parte do serviço.",
  },
  {
    id: "implantacao-sites-compartilhados",
    categoria: "implantacao",
    icon: "grid",
    titulo: "Implantação de sites compartilhados",
    resumo: "Sites preparados para receber mais de uma operadora na mesma estrutura.",
    informado: ["Implantação de sites compartilhados."],
    explicacao:
      "Em um site compartilhado, a mesma torre e o mesmo terreno atendem a mais de um cliente. Por isso, a estrutura é dimensionada para a carga de vários conjuntos de antenas, e o espaço do terreno é organizado para abrigar os equipamentos de cada um. Esse modelo evita a construção de várias torres próximas e divide o custo da infraestrutura.",
    aplicacoes: [
      "Torres usadas por mais de uma operadora",
      "Adequação de sites existentes para receber novos clientes",
      "Regiões onde reduzir o número de estruturas é importante",
    ],
    beneficios: [
      "Melhor aproveitamento de cada local",
      "Menos estruturas para construir e manter",
    ],
    confirmar:
      "Confirmar se o serviço inclui adequação de sites já existentes ou apenas implantação nova.",
  },
  {
    id: "reforcos",
    categoria: "estruturas",
    icon: "hardhat",
    titulo: "Reforços",
    resumo: "Reforço de estruturas para suportar novas cargas e prolongar sua vida útil.",
    informado: ["Reforços."],
    explicacao:
      "Com o tempo, uma estrutura pode precisar receber mais antenas, equipamentos ou passar a enfrentar cargas maiores do que as previstas no projeto original. O reforço consiste em adicionar ou substituir elementos da estrutura (e, quando necessário, da fundação) com base em uma análise estrutural, para que ela continue segura.",
    aplicacoes: [
      "Torres que vão receber novas antenas ou equipamentos",
      "Estruturas com desgaste ou danos identificados em vistoria",
      "Adequação a novos requisitos de carga",
    ],
    beneficios: [
      "Estrutura adequada à carga real",
      "Aproveitamento de estruturas existentes em vez de construir novas",
    ],
    confirmar: "Confirmar se o serviço inclui a análise estrutural ou apenas a execução do reforço.",
  },
  {
    id: "montagem-pintura-estruturas-metalicas",
    categoria: "estruturas",
    icon: "wrench",
    titulo: "Montagem e pintura de estruturas metálicas",
    resumo: "Montagem de estruturas metálicas e pintura de proteção contra o desgaste.",
    informado: ["Montagem e pintura de estruturas metálicas."],
    explicacao:
      "A montagem segue o projeto, peça por peça, com equipes treinadas para trabalho em altura e procedimentos de segurança específicos. A pintura protege o metal contra corrosão e, quando exigido pela regulamentação aplicável, também pode incluir a sinalização da estrutura. Um bom acabamento aumenta a durabilidade e reduz a necessidade de manutenção.",
    aplicacoes: [
      "Torres, postes e outras estruturas metálicas",
      "Repintura de estruturas com sinais de desgaste",
      "Montagem de novas estruturas",
    ],
    beneficios: [
      "Montagem conforme o projeto",
      "Estrutura protegida contra corrosão por mais tempo",
    ],
    confirmar: "Confirmar o tipo de pintura executado e se inclui a sinalização da estrutura.",
  },
  {
    id: "alteamento-ev",
    categoria: "estruturas",
    icon: "tower",
    titulo: "Alteamento de estruturas verticais (EV)",
    resumo: "Aumento da altura de uma estrutura vertical já existente.",
    informado: ["Alteamento de EV."],
    explicacao:
      "Alterar uma estrutura vertical significa acrescentar seções para elevá-la. Isso pode ser necessário para melhorar a cobertura, superar obstáculos ou abrir espaço para mais antenas. Como a altura maior muda os esforços sobre a estrutura e a fundação, o alteamento depende de análise estrutural e, quando aplicável, de aprovação dos órgãos competentes.",
    aplicacoes: [
      "Melhoria de cobertura em locais com obstáculos ao redor",
      "Abertura de posições extras para antenas",
      "Aproveitamento de estruturas existentes",
    ],
    beneficios: [
      "Mais altura sem precisar construir uma nova estrutura",
      "Estrutura verificada para a nova condição de carga",
    ],
    confirmar:
      "Confirmar o significado de \"EV\" (estrutura vertical) e se o serviço inclui projeto e licenças.",
  },
  {
    id: "vias-de-acesso",
    categoria: "acessos",
    icon: "map",
    titulo: "Vias de acesso de sites",
    resumo: "Construção e recuperação de acessos para chegar ao site com segurança.",
    informado: ["Vias de acesso de sites."],
    explicacao:
      "Todo site precisa de um caminho que permita chegar até ele com veículos, materiais e equipes, mesmo em períodos de chuva. A via de acesso envolve regularização do terreno, drenagem e revestimento adequado ao tipo de solo. Um acesso bem feito facilita a obra, a manutenção e o atendimento em emergências.",
    aplicacoes: [
      "Novos sites em locais sem acesso adequado",
      "Recuperação de acessos danificados por chuva ou uso",
      "Melhoria de acessos para veículos pesados",
    ],
    beneficios: [
      "Acesso mais seguro e utilizável o ano todo",
      "Menos atrasos em obras e manutenções",
    ],
    confirmar: "Confirmar o tipo de acesso executado (pavimentação, cascalhamento, drenagem).",
  },
  {
    id: "faixa-de-servidao",
    categoria: "acessos",
    icon: "map",
    titulo: "Serviço de faixa de servidão",
    resumo: "Conservação e manutenção da faixa de terreno usada pela infraestrutura.",
    informado: ["Serviço de faixa de servidão."],
    explicacao:
      "A faixa de servidão é a área de terreno destinada à passagem ou ao uso de uma infraestrutura, como linhas de energia ou acessos. Para a rede funcionar com segurança, essa faixa precisa estar livre de obstáculos, como vegetação alta, e bem identificada. O serviço cuida de manter essa área em condições adequadas.",
    aplicacoes: [
      "Faixas de linhas e redes de energia",
      "Faixas de acesso a sites",
      "Áreas que exigem limpeza e controle de vegetação",
    ],
    beneficios: [
      "Faixa livre e segura para operação e manutenção",
      "Menos risco de falhas causadas por vegetação ou obstruções",
    ],
    confirmar:
      "Confirmar o escopo exato (limpeza e roçagem, demarcação, regularização) antes de publicar.",
  },
  {
    id: "eletrica-media-baixa-tensao",
    destaque: true,
    categoria: "eletrica",
    icon: "bolt",
    titulo: "Instalações e manutenção elétrica de média e baixa tensão",
    resumo: "Instalação e manutenção de redes e equipamentos elétricos de média e baixa tensão.",
    informado: ["Instalações e manutenção elétrica de média e baixa tensão."],
    explicacao:
      "A parte elétrica leva energia até o site com segurança e a mantém funcionando. Na baixa tensão estão quadros, circuitos e proteções; na média tensão, a rede que alimenta transformadores e subestações. O serviço exige profissionais habilitados, que seguem normas como a NR-10 (segurança em instalações elétricas) e as normas técnicas aplicáveis, como a NBR 5410 (baixa tensão) e a NBR 14039 (média tensão).",
    aplicacoes: [
      "Alimentação elétrica de sites de telecomunicações",
      "Extensão e adequação de redes",
      "Manutenção de quadros, proteções e transformadores",
    ],
    beneficios: [
      "Instalação dimensionada para a carga",
      "Serviço executado conforme normas e procedimentos de segurança",
    ],
    confirmar:
      "Confirmar se há parceria ou autorização de concessionárias para ligações e quais faixas de tensão são atendidas.",
  },
  {
    id: "vistoria-tecnica",
    categoria: "vistorias",
    icon: "clipboard",
    titulo: "Vistoria técnica",
    resumo: "Inspeção do local para registrar suas condições reais antes ou depois da obra.",
    informado: ["Vistoria técnica."],
    explicacao:
      "A vistoria técnica registra como o local realmente está: acessos, espaço disponível, estrutura existente, energia e condições do entorno. Em telecomunicações, é comum que ela resulte em um relatório com fotos e medições, usado como base para projeto, aprovação e acompanhamento da obra.",
    aplicacoes: [
      "Levantamento antes de uma obra nova ou de uma ampliação",
      "Documentação técnica exigida por clientes e operadoras",
      "Conferência do que foi executado antes do aceite",
    ],
    beneficios: [
      "Decisões baseadas em dados reais do local",
      "Documentação organizada e rastreável",
    ],
    confirmar:
      "Confirmar os tipos de vistoria atendidos (TSSR, SCI, Pré-Comar, Comar) e quais clientes ou operadoras exigem cada um.",
  },
  {
    id: "laudos-spda",
    categoria: "vistorias",
    icon: "clipboard",
    titulo: "Laudos de SPDA",
    resumo: "Laudos técnicos do sistema de proteção contra descargas atmosféricas.",
    informado: ["Laudos de SPDA."],
    explicacao:
      "O SPDA (sistema de proteção contra descargas atmosféricas), conhecido popularmente como para-raios, conduz com segurança a energia de um raio até a terra. O laudo reúne a inspeção de captores, descidas e aterramento, além de medições, e indica se o sistema está em condições de proteger pessoas e equipamentos. A referência técnica para o tema é a norma NBR 5419.",
    aplicacoes: [
      "Torres e estruturas com para-raios instalados",
      "Inspeções periódicas exigidas por clientes e seguradoras",
      "Verificação após obras ou eventos de descarga",
    ],
    beneficios: [
      "Segurança para pessoas e equipamentos",
      "Documento técnico para comprovar a conformidade do sistema",
    ],
    confirmar:
      "Confirmar o responsável técnico que assina o laudo e se inclui medição de aterramento.",
  },
  {
    id: "manutencao",
    destaque: true,
    categoria: "manutencao",
    icon: "wrench",
    titulo: "Manutenção: preventiva, corretiva e zeladoria",
    resumo: "Rotina programada, reparos quando necessário e conservação do site.",
    informado: ["Manutenção preventiva.", "Manutenção corretiva.", "Zeladoria."],
    explicacao:
      "A manutenção preventiva acontece em intervalos planejados, antes de o problema aparecer: verifica-se o estado da estrutura, dos acessos e dos equipamentos. A corretiva entra quando algo falha e precisa ser reparado. A zeladoria cuida da conservação do local no dia a dia, como limpeza, controle de vegetação, cercas e portões.",
    aplicacoes: [
      "Rotinas periódicas em sites já em operação",
      "Reparos de falhas identificadas em vistoria ou chamado",
      "Conservação geral do terreno e da estrutura",
    ],
    beneficios: [
      "Problemas encontrados cedo, antes de virarem falhas",
      "Reparos feitos por quem já conhece o site",
    ],
    confirmar: "Confirmar periodicidade, formato dos relatórios e formas de contrato.",
  },
];

// Capitais/estados informados no site oficial da empresa.
export const regioes: { nome: string; locais: string }[] = [
  { nome: "Norte", locais: "Belém (PA), Macapá (AP), Manaus (AM), Porto Velho (RO) e Acre (AC)" },
  { nome: "Nordeste", locais: "São Luís (MA), Teresina (PI), Fortaleza (CE), Natal (RN), João Pessoa (PB), Recife (PE) e Salvador (BA)" },
  { nome: "Centro-Oeste", locais: "Cuiabá (MT), Brasília (DF) e Campo Grande (MS)" },
  { nome: "Sudeste", locais: "Belo Horizonte (MG), Vitória (ES), Rio de Janeiro (RJ) e São Paulo (SP)" },
  { nome: "Sul", locais: "Curitiba (PR), Florianópolis (SC) e Porto Alegre (RS)" },
];

// Dados de contato CONFIRMADOS no site oficial (vantechdobrasil.com.br).
// Confirme com a empresa antes de publicar.
export const contatoOficial = {
  telefone: "+55 92 99292-5200",
  whatsapp: "5592992925200", // so digitos, usado em wa.me
  endereco: "Avenida Creta, 12, Nova Cidade, Manaus - AM, CEP 69097-438",
};