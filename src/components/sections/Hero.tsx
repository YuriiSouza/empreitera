import { MapPin, CheckCircle2 } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl, defaultQuoteMessage } from "@/lib/whatsapp";
import { featuredServices } from "@/config/services";
import { Container, ButtonAnchor, ButtonLink } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Detalhes de fundo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-royal/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Texto */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/90">
              <MapPin className="h-4 w-4 text-accent" aria-hidden />
              Atendemos {site.region}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Seus problemas resolvidos:{" "}
              <span className="text-accent">reparos e manutenção</span> para o
              seu lar.
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              Serviços rápidos, confiáveis e profissionais para todas as suas
              necessidades domésticas. Do pingo na torneira à reforma do
              cantinho — a gente resolve.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonAnchor
                href={whatsappUrl(defaultQuoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                Solicite um Orçamento Grátis
              </ButtonAnchor>
              <ButtonLink href="/servicos" variant="outline" size="lg" className="!bg-white/5 !text-white !border-white/25 hover:!border-white hover:!text-white">
                Ver todos os serviços
              </ButtonLink>
            </div>

            {/* Selos de confiança */}
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
              {["Orçamento sem compromisso", "Profissionais de confiança", "Serviço com garantia"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Cartão de serviços em destaque */}
          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur sm:p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white/70">
                Principais serviços
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {featuredServices.map(({ slug, title, icon: Icon }) => (
                  <div
                    key={slug}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-accent/40 hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-sm font-medium leading-tight text-white">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
