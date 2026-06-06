import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { services } from "@/config/services";
import { Container } from "@/components/ui";
import { DetailedServices } from "@/components/sections/DetailedServices";
import { Process } from "@/components/sections/Process";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Faq } from "@/components/sections/Faq";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Serviços e Orçamento",
  description:
    "Lista completa de serviços de reparos e manutenção: elétrica, hidráulica, pintura, pisos, alvenaria, montagem de móveis e mais. Solicite seu orçamento grátis pelo WhatsApp.",
};

export default function ServicosPage() {
  return (
    <>
      {/* Banner da página */}
      <section className="bg-navy text-white">
        <Container className="py-14 sm:py-16">
          <nav aria-label="Trilha" className="flex items-center gap-1.5 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRight className="h-4 w-4" aria-hidden />
            <span className="text-white/90">Serviços e Orçamento</span>
          </nav>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
            Serviços detalhados e orçamento
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Tudo o que fazemos, organizado por categoria — e o caminho mais
            rápido para resolver o que você precisa.
          </p>

          {/* Atalhos por categoria */}
          <div className="mt-7 flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/90 transition-colors hover:border-accent hover:text-white"
              >
                {s.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      <DetailedServices />
      <Process />
      <QuoteForm />
      <Faq />
      <CTABand
        title="Ainda com dúvida? Fale com a gente."
        subtitle="Conte o que precisa pelo WhatsApp e nós orientamos o melhor caminho."
      />
    </>
  );
}
