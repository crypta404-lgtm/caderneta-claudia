const defaultCache = require("next-pwa/cache");

const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa não registra o worker sozinho: quem registra é
  // components/registrar-sw.tsx.
  register: false,
  // Esse arquivo não é servido (responde 404) e, se entrar no precache, o worker não instala.
  buildExcludes: [/app-build-manifest\.json$/],
  // Em "npm run dev" não gera worker: o cache atrapalharia ver as mudanças.
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    // Os números do resumo nunca vêm do cache: sem internet, o bloco fica vazio
    // em vez de mostrar valores velhos como se fossem atuais.
    {
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
    },
    // Páginas: tenta a rede e, sem internet, abre a última cópia guardada.
    {
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 5,
        expiration: { maxEntries: 32, maxAgeSeconds: 7 * 24 * 60 * 60 },
      },
    },
    ...defaultCache,
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
