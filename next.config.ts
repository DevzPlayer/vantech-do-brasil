import type { NextConfig } from "next";

// Mesmo padrao do chat-server (PORT=3001 no chat-server/.env). Se mudar a porta la, defina CHAT_PROXY_TARGET.
const CHAT_TARGET = process.env.CHAT_PROXY_TARGET || "http://localhost:3001";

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