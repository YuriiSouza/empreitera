import Link from "next/link";
import { Wrench, MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui";

/** Ícones de marca (lucide removeu os brand icons; usamos SVG inline). */
function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function Facebook({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-navy text-white/80">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-royal text-white">
                <Wrench className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-lg font-bold text-white">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              {site.tagline}. Atendemos {site.region} com pontualidade,
              qualidade e garantia.
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Rodapé">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/#servicos" className="hover:text-white">Serviços</Link>
              </li>
              <li>
                <Link href="/#diferenciais" className="hover:text-white">Por que nos escolher</Link>
              </li>
              <li>
                <Link href="/#galeria" className="hover:text-white">Antes e Depois</Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:text-white">Serviços e Orçamento</Link>
              </li>
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contato
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>{site.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>{site.hours}</span>
              </li>
            </ul>
          </div>

          {/* Redes sociais */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Redes sociais
            </h3>
            <div className="mt-4 flex gap-3">
              {site.social.instagram && (
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
                >
                  <Instagram className="h-5 w-5" aria-hidden />
                </a>
              )}
              {site.social.facebook && (
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-white/20"
                >
                  <Facebook className="h-5 w-5" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link href="/servicos#faq" className="hover:text-white">
              Perguntas frequentes
            </Link>
            <span className="text-white/40">Política de Privacidade</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
