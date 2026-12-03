"use client";

import { useEffect } from "react";

// O next-pwa não registra o worker no App Router (register: false no next.config.js).
// Este componente registra /sw.js e guarda a página em que o app abriu no cache "paginas".
// Essa primeira página carregou antes de o worker existir; sem isto, ela só iria para o
// cache na próxima visita, e o app instalado não abriria sem internet logo de cara.
export default function RegistrarSW() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    let cancelado = false;

    async function registrar() {
      try {
        await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;
        if (cancelado || !("caches" in window)) return;

        const url = window.location.href;
        const resposta = await fetch(url, { credentials: "same-origin" });
        // Não guarda erro nem o desvio para /login como se fosse a página pedida.
        if (resposta.ok && !resposta.redirected) {
          const cache = await caches.open("paginas");
          await cache.put(url, resposta);
        }
      } catch (erro) {
        console.error("Falha ao registrar o service worker", erro);
      }
    }

    registrar();
    return () => {
      cancelado = true;
    };
  }, []);

  return null;
}
