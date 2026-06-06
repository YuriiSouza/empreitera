import { ArrowRight } from "lucide-react";
import { services } from "@/config/services";
import { Container, SectionHeading, ButtonLink } from "@/components/ui";

export function ServicesGrid() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="O que fazemos"
          title="Nossos serviços"
          subtitle="Um time só para resolver os reparos e a manutenção da sua casa. Escolha a categoria e fale com a gente."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ slug, title, short, icon: Icon }) => (
            <div
              key={slug}
              className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-royal/30 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-soft text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {short}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <ButtonLink href="/servicos" variant="primary" size="lg">
            Ver todos os serviços em detalhe
            <ArrowRight className="h-5 w-5" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
