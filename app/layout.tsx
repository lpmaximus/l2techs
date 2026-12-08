import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://l2techs.com"),
  title: "L2techs — Engenharia industrial e software para projetos",
  description:
    "Projetos mecânicos industriais (tubulação, bombeamento, HVAC, estruturas e equipamentos) e o DataPulse, plataforma de controle, verificação e medição de projetos de engenharia.",
  openGraph: {
    title: "L2techs — Engenharia industrial e software",
    description: "Projetos que chegam ao cliente verificados e sem retrabalho.",
    url: "https://l2techs.com",
    siteName: "L2techs",
    locale: "pt_BR",
    type: "website",
    images: ["/img/dp-ui.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
