"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

type Grupo = { titulo?: string; itens: string[] };
type Aba = { id: string; rotulo: string; icon: string; resumo: string; grupos: Grupo[] };

// Conteudo conforme o portfolio da Vantech (2024, rev. 02).
const ABAS: Aba[] = [
  {
    id: "aquisicao",
    rotulo: "Aquisição e licenciamento",
    icon: "doc",
    resumo: "Do levantamento do local à documentação aprovada.",
    grupos: [
      {
        titulo: "Aquisição",
        itens: [
          "Análise de legislações",
          "Levantamento com relatório de candidatos válidos (candidatos no SAR, licenciáveis e/ou passíveis de regulação)",
          "Relatórios críticos",
          "Pré-Comar e inexigibilidade",
          "Coleta da documentação para aprovação (candidato qualificado)",
          "Assinatura do contrato e negociações",
        ],
      },
      {
        titulo: "Licenciamento",
        itens: [
          "Consulta prévia nos órgãos reguladores",
          "Anuência em prefeituras",
          "Licença prévia (ambiental)",
          "Licenças urbanísticas e ambientais",
          "Protocolos",
          "Emissão de documentos em cartórios",
        ],
      },
    ],
  },
  {
    id: "preventiva",
    rotulo: "Manutenção preventiva",
    icon: "clipboard",
    resumo: "Rotina de vistorias e conservação para evitar falhas.",
    grupos: [
      {
        titulo: "Vistorias e relatórios",
        itens: [
          "Vistoria de equipamentos e antenas instalados",
          "Licenciamento para Site Acquisition",
          "Relatórios de TSSR, REI, Saída de Clientes e Ran Sharing",
          "Vistorias em geral",
        ],
      },
      {
        titulo: "Conservação do site",
        itens: [
          "Limpeza e conservação",
          "Verificação do fechamento da área e defensas perimetrais",
          "Verificação de sistemas de energia solar on-grid e off-grid",
        ],
      },
      {
        titulo: "Estrutura da torre",
        itens: [
          "Vistoria de cabos de aço, escadas, estais, trava-quedas, parafusos, porcas, esticadores, bases e plataformas, alças pré-formadas e fixações",
          "Tensionamento de cabos e estais",
        ],
      },
    ],
  },
  {
    id: "corretiva",
    rotulo: "Manutenção corretiva",
    icon: "wrench",
    resumo: "Reparos, reforços e obras para recolocar o site em condição.",
    grupos: [
      {
        titulo: "Elétrica e conservação",
        itens: [
          "Serviços de manutenção elétrica",
          "Execução e reparos na entrada de energia",
          "Pintura, lavagem e raspagem",
          "Tratamento com antioxidante",
        ],
      },
      {
        titulo: "Obras e estruturas",
        itens: [
          "Obras civis em geral",
          "Construção de novas bases e reforços",
          "Fornecimento e montagem de estruturas metálicas (torre, guarda-corpo, mastro, portão, escada, esteira etc.)",
          "Implantação de novos sites",
          "Sites Collo",
        ],
      },
      {
        titulo: "Cabos, SPDA e vedação",
        itens: [
          "Inspeção e substituição de cabos de aço",
          "Laudo e correções de SPDA e aterramento",
          "Execução de impermeabilização e teste de estanqueidade",
        ],
      },
    ],
  },
  {
    id: "estradas",
    rotulo: "Estradas e ramais",
    icon: "road",
    resumo: "Acesso aos sites em boas condições, o ano todo.",
    grupos: [
      {
        titulo: "Manutenção de estradas e ramais",
        itens: ["Abertura de estradas", "Limpeza", "Raspagem", "Compactação e melhorias"],
      },
    ],
  },
  {
    id: "fibra",
    rotulo: "Fibra óptica",
    icon: "fiber",
    resumo: "Do projeto óptico à manutenção da rede.",
    grupos: [
      {
        itens: [
          "Projeto óptico",
          "Documentação da rede e relatórios ópticos",
          "Análise de testes com OTDR",
          "Lançamento de cabo óptico",
          "Fusão e montagem de CEO, DGO e DIO",
          "Instalação de equipamentos ópticos",
          "Manutenção de rede",
        ],
      },
    ],
  },
  {
    id: "desmobilizacao",
    rotulo: "Desmobilização",
    icon: "tower",
    resumo: "Retirada organizada de sites.",
    grupos: [
      {
        titulo: "Desmobilização de sites",
        itens: ["Retirada de antenas e equipamentos", "Desmontagem de torres", "Armazenamento e transporte"],
      },
    ],
  },
  {
    id: "condominios",
    rotulo: "Obras e reformas condominiais",
    icon: "building",
    resumo: "A experiência em obra civil aplicada a condomínios.",
    grupos: [
      {
        itens: [
          "Projetos, construção e gestão",
          "Laudos e consultoria técnica",
          "Fundações de obras civis",
          "Reformas",
          "Pinturas, pisos e revestimentos",
          "Limpeza de fachadas",
        ],
      },
    ],
  },
];

export default function EscopoTecnico() {
  const [id, setId] = useState(ABAS[0].id);
  const aba = ABAS.find((a) => a.id === id) ?? ABAS[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-10">
      {/* Abas */}
      <div
        role="tablist"
        aria-label="Escopo técnico"
        aria-orientation="vertical"
        className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
      >
        {ABAS.map((a) => {
          const ativo = a.id === id;
          return (
            <button
              key={a.id}
              role="tab"
              id={`aba-${a.id}`}
              aria-selected={ativo}
              aria-controls={`painel-${a.id}`}
              type="button"
              onClick={() => setId(a.id)}
              className={`group flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-[15px] font-semibold transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand lg:shrink ${
                ativo
                  ? "border-brand bg-brand text-white shadow-lg shadow-brand/30"
                  : "border-white/10 bg-ink-800/40 text-slate-200 hover:-translate-y-0.5 hover:border-brand/50 hover:bg-ink-800 lg:hover:translate-x-1 lg:hover:translate-y-0"
              }`}
            >
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition ${
                  ativo ? "bg-white/20" : "bg-white/5 text-sky-300 group-hover:text-brand"
                }`}
              >
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <span className="whitespace-nowrap lg:whitespace-normal">{a.rotulo}</span>
            </button>
          );
        })}
      </div>

      {/* Painel */}
      <div
        key={aba.id}
        role="tabpanel"
        id={`painel-${aba.id}`}
        aria-labelledby={`aba-${aba.id}`}
        className="animate-[subir_0.5s_ease-out_both] rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/80 p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand">
            <Icon name={aba.icon} className="h-7 w-7" />
          </span>
          <div>
            <h3 className="text-2xl font-bold text-white">{aba.rotulo}</h3>
            <p className="mt-1 text-base text-slate-300">{aba.resumo}</p>
          </div>
        </div>

        <div
          className={`mt-8 grid gap-6 ${aba.grupos.length > 1 ? "md:grid-cols-2" : ""} ${
            aba.grupos.length > 2 ? "xl:grid-cols-3" : ""
          }`}
        >
          {aba.grupos.map((g, gi) => (
            <div
              key={g.titulo ?? gi}
              className="rounded-xl border border-white/10 bg-ink-950/40 p-5 transition duration-300 hover:border-brand/40"
            >
              {g.titulo && (
                <h4 className="text-sm font-semibold uppercase tracking-widest text-brand">
                  {g.titulo}
                </h4>
              )}
              <ul className={`space-y-2.5 ${g.titulo ? "mt-4" : ""}`}>
                {g.itens.map((t, i) => (
                  <li
                    key={t}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className="flex animate-[subir_0.5s_ease-out_both] items-start gap-3 text-base leading-relaxed text-slate-200"
                  >
                    <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
