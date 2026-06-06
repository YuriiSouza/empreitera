import { differentials } from "@/config/content";
import { Container, SectionHeading } from "@/components/ui";

export function WhyChooseUs() {
  return (
    <section id="diferenciais" className="scroll-mt-20 bg-surface-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Por que nos escolher"
          title="Profissionais que você convida sem preocupação"
          subtitle="Sabemos que receber alguém em casa exige confiança. Por isso, cuidamos de cada detalhe — do horário à limpeza no final."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-line bg-white p-6 text-center"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
