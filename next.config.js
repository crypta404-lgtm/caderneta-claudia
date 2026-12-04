const withPWA = require("next-pwa")({
  dest: "public",
  // No App Router o next-pwa não registra o worker sozinho: quem registra é
  // components/registrar-sw.tsx.
  register: false,
  // Esse arquivo não é servido (responde 404) e, se entrar no precache, o worker não instala.
  buildExcludes: [/app-build-manifest\.json$/],
  // Em "npm run dev" não gera worker: o cache atrapalharia ver as mudanças.
  disable: process.env.NODE_ENV === "development",
  // A ordem importa: o worker usa a primeira regra que bate com o pedido.
  runtimeCaching: [
    // 1. Resumo do mês e qualquer outra rota /api: só a rede, nunca uma cópia antiga.
    //    A regra olha só o caminho, então vale em http://localhost e em https na Vercel.
    {
      urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
      handler: "NetworkOnly",
    },
    // 3. Páginas abertas pelo navegador: tenta a rede e, se ela não responder em 3 s,
    //    abre a última cópia guardada em "paginas" (a mesma que o registrar-sw.tsx preenche).
    {
      urlPattern: ({ request }) => request.mode === "navigate",
      handler: "NetworkFirst",
      options: {
        cacheName: "paginas",
        networkTimeoutSeconds: 3,
        expiration: { maxEntries: 32, maxAgeSeconds: 7 * 24 * 60 * 60 },
      },
    },
    // 2. Imagens, fontes, CSS e JS: do cache primeiro. Os arquivos do Next têm hash
    //    no nome, então uma versão nova chega com outro nome e não fica presa no cache.
    {
      urlPattern: ({ request, url }) =>
        ["image", "font", "style", "script"].includes(request.destination) ||
        /\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|css|js)$/i.test(url.pathname),
      handler: "CacheFirst",
      options: {
        cacheName: "estaticos",
        expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
      },
    },
  ],
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = withPWA(nextConfig);
