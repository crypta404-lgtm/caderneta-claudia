import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.claudia.financas",
  appName: "Financas Claudia",
  // Obrigatório, mas o app não usa: as telas vêm do server.url. A pasta public só tem
  // manifest e ícones, então quase nada é copiado para dentro do APK.
  webDir: "public",
  server: {
    // O app abre o painel publicado. Cada deploy na Vercel já aparece no app, sem APK novo.
    url: "https://caderneta-claudia-znas.vercel.app/dashboard",
    // Só HTTPS: nada de http sem criptografia.
    cleartext: false,
  },
};

export default config;
