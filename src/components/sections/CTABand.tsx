import { MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl, defaultQuoteMessage } from "@/lib/whatsapp";
import { Container, ButtonAnchor } from "@/components/ui";

/** Faixa de chamada para ação reutilizada no fim das páginas. */
export function CTABand({
  title = "Precisa de um reparo? A gente resolve.",
  subtitle = "Mande uma mensagem agora e receba seu orçamento sem compromisso.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-royal">
      <Container className="py-14 sm:py-16">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 max-w-xl text-white/85">{subtitle}</p>
          </div>
          <ButtonAnchor
            href={whatsappUrl(defaultQuoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="shrink-0 !bg-white !text-royal hover:!bg-white/90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden />
            Falar com a {site.name}
          </ButtonAnchor>
        </div>
      </Container>
    </section>
  );
}
