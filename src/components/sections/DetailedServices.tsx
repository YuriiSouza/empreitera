import { Check, MessageCircle } from "lucide-react";
import { services } from "@/config/services";
import { whatsappUrl, quoteForService } from "@/lib/whatsapp";
import { Container, SectionHeading, ButtonAnchor } from "@/components/ui";

export function DetailedServices() {
  return (
    <section id="lista" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Tudo o que fazemos"
          title="Serviços detalhados"
          subtitle="Veja a lista completa por categoria. Achou o que precisa? É só pedir o orçamento direto pelo WhatsApp."
        />

        <div className="mt-12 space-y-6">
          {services.map(({ slug, title, short, items, icon: Icon }) => (
            <div
              key={slug}
              id={slug}
              className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row">
                {/* Cabeçalho da categoria */}
                <div className="lg:w-72 lg:shrink-0">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="text-xl font-bold text-navy">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {short}
                  </p>
                  <ButtonAnchor
                    href={whatsappUrl(quoteForService(title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    className="mt-4"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Orçamento de {title}
                  </ButtonAnchor>
                </div>

                {/* Itens */}
                <ul className="grid flex-1 gap-3 sm:grid-cols-2">
                  {items.map((item) => (
                    <li
                      key={item.title}
                      className="flex gap-3 rounded-xl bg-surface-soft p-4"
                    >
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden />
                      <div>
                        <p className="font-semibold text-navy">{item.title}</p>
                        <p className="mt-0.5 text-sm text-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
