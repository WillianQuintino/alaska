import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: "Alaska Sorvetes | O Sabor Premium de Sumaré",
  description: "Sorvetes artesanais e açaí premium direto da fábrica. Visite nossas lojas em Sumaré: Jardim Europa e Jardim Picerno.",
  keywords: ["sorvete", "açaí", "sumaré", "sorveteria", "artesanal", "premium", "fábrica de sorvete"],
  authors: [{ name: "Alaska Sorvetes" }],
  robots: "index, follow",
  openGraph: {
    title: "Alaska Sorvetes | O Sabor Premium de Sumaré",
    description: "Sorvetes artesanais e açaí premium direto da fábrica.",
    images: ["/images/hero-premium.png"],
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${fredoka.variable} ${nunito.variable} antialiased font-body`}
      >
        {children}
      </body>
    </html>
  );
}
