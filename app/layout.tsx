import type { Metadata, Viewport } from "next";
import RegistrarSW from "@/components/registrar-sw";
import "./globals.css";

export const metadata: Metadata = {
  title: "Caderneta da Cláudia",
  description: "Controle financeiro da família da Cláudia",
  manifest: "/manifest.json",
  // iPhone: o Safari não usa os ícones do manifest na tela de início.
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    title: "Financas",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  themeColor: "#6D4C41",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <RegistrarSW />
      </body>
    </html>
  );
}
