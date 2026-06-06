import { processSteps } from "@/config/content";
import { Container, SectionHeading } from "@/components/ui";

export function Process() {
  return (
    <section className="bg-surface-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Simples assim"
          title="Como funciona"
          subtitle="Do primeiro contato à entrega, sem complicação e sem surpresa no orçamento."
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.number} className="relative">
              {/* Conector */}
              {i < processSteps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-[3.25rem] top-7 hidden h-px w-[calc(100%-2rem)] bg-line lg:block"
                />
              )}
              <div className="relative rounded-2xl border border-line bg-white p-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-royal text-xl font-bold text-white">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
