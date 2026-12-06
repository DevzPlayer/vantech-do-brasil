import ChatWidget from "@/components/ChatWidget";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { contatoOficial, regioes } from "@/lib/servicos";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | Engenharia, Telecom e Infraestrutura`,
  description: site.description,
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/fotos/contato.jpg", alt: "Infraestrutura de telecomunicações" }],
  },
  twitter: { card: "summary_large_image" },
};

// Dados estruturados (schema.org) para o Google entender quem é a empresa.
const dadosEmpresa = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.legalName,
  alternateName: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/fotos/contato.jpg`,
  telephone: contatoOficial.telefone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida Creta, 12, Nova Cidade",
    addressLocality: "Manaus",
    addressRegion: "AM",
    postalCode: "69097-438",
    addressCountry: "BR",
  },
  areaServed: regioes.map((r) => r.nome),
};

export const viewport: Viewport = { themeColor: "#070b14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEmpresa).replace(/</g, "\\u003c") }}
        />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}