import type { NextConfig } from "next";

// Para onde o site repassa o chat (/socket.io).
// - Na Vercel: servidor publico onde o chat-server roda (gateway na porta 3006 -> chat na 3001).
// - Local: chat-server na mesma maquina (PORT=3001 no chat-server/.env).
// CHAT_PROXY_TARGET sobrescreve os dois.
const CHAT_TARGET =
  process.env.CHAT_PROXY_TARGET ||
  (process.env.VERCEL ? "http://143.20.50.201:3006" : "http://localhost:3001");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Libera o site aberto por tunel (ngrok) no modo dev.
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "*.ngrok-free.app",
    "*.ngrok.app",
    "*.ngrok.io",
  ],

  // O socket.io termina com "/" e o Next removeria a barra.
  skipTrailingSlashRedirect: true,

  // Repassa o chat pela mesma origem do site (so precisa de 1 tunel).
  async rewrites() {
    return [
      { source: "/socket.io", destination: `${CHAT_TARGET}/socket.io/` },
      {
        source: "/socket.io/:path*",
        destination: `${CHAT_TARGET}/socket.io/:path*`,
      },
    ];
  },
};

export default nextConfig;