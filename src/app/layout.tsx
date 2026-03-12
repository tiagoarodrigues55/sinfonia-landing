import type { Metadata } from "next";
import { Instrument_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Sinfonia | Recuperação de Crédito com IA",
  description:
    "Plataforma de automação de recuperação de crédito com inteligência artificial. Orquestração automatizada do primeiro contato à execução judicial.",
  keywords: [
    "recuperação de crédito",
    "cobrança automatizada",
    "IA cobrança",
    "inadimplência",
    "automação judicial",
    "NBA cobrança",
  ],
  authors: [{ name: "Sinfonia" }],
  openGraph: {
    title: "Sinfonia | Recuperação de Crédito com IA",
    description:
      "Orquestração automatizada que decide o melhor canal, momento e abordagem para cada devedor.",
    url: "https://sinfonia.com.br",
    siteName: "Sinfonia",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sinfonia | Recuperação de Crédito com IA",
    description:
      "Orquestração automatizada que decide o melhor canal, momento e abordagem para cada devedor.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${instrumentSans.variable} ${spaceMono.variable} antialiased`}
      >
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
