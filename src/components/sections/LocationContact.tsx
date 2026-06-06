import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl, defaultQuoteMessage } from "@/lib/whatsapp";
import { Container, SectionHeading, ButtonAnchor } from "@/components/ui";

export function LocationContact() {
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapsQuery
  )}&output=embed`;
  const mapDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    site.mapsQuery
  )}`;

  const contactItems = [
    { icon: MapPin, label: "Endereço", value: site.address },
    { icon: Phone, label: "Telefone", value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}` },
    { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Horário", value: site.hours },
  ];

  return (
    <section id="contato" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Onde estamos"
          title="Localização e contato"
          subtitle={`Atendemos ${site.region}. Fale com a gente pelo canal que preferir.`}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Informações */}
          <div className="flex flex-col">
            <ul className="space-y-5">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-soft text-royal">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="text-lg font-semibold text-navy hover:text-royal">
                        {value}
                      </a>
                    ) : (
                      <p className="text-lg font-semibold text-navy">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonAnchor
                href={whatsappUrl(defaultQuoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                Falar no WhatsApp
              </ButtonAnchor>
              <ButtonAnchor
                href={mapDirections}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
              >
                <Navigation className="h-5 w-5" aria-hidden />
                Como chegar
              </ButtonAnchor>
            </div>
          </div>

          {/* Mapa */}
          <div className="overflow-hidden rounded-2xl border border-line shadow-sm">
            <iframe
              title={`Mapa — ${site.name}`}
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
