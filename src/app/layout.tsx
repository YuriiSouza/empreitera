import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name}: serviços de reparos e manutenção residencial em ${site.region}. Elétrica, hidráulica, pintura, pisos, montagem de móveis e mais. Orçamento grátis pelo WhatsApp.`,
  keywords: [
    "faz-tudo",
    "reparos residenciais",
    "manutenção",
    "eletricista",
    "encanador",
    "pintor",
    site.region,
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: `Reparos e manutenção para o seu lar em ${site.region}. Rápido, confiável e com garantia.`,
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
