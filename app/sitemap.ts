import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = [
    { caminho: "", prioridade: 1 },
    { caminho: "/servicos", prioridade: 0.9 },
    { caminho: "/quem-somos", prioridade: 0.8 },
    { caminho: "/clientes", prioridade: 0.7 },
  ];
  return paginas.map((p) => ({
    url: `${site.url}${p.caminho}`,
    changeFrequency: "monthly",
    priority: p.prioridade,
  }));
}
