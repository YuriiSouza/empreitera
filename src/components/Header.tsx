"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Wrench, Phone } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl, defaultQuoteMessage } from "@/lib/whatsapp";
import { Container, ButtonAnchor } from "@/components/ui";

const navLinks = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#diferenciais", label: "Por que nós" },
  { href: "/#galeria", label: "Antes e Depois" },
  { href: "/#depoimentos", label: "Depoimentos" },
  { href: "/servicos", label: "Serviços e Orçamento" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label={`${site.name} — página inicial`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white">
              <Wrench className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-lg font-bold tracking-tight text-navy">
              {site.name}
            </span>
          </Link>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink transition-colors hover:text-royal"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${site.phone.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 text-sm font-medium text-navy hover:text-royal"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone}
            </a>
            <ButtonAnchor
              href={whatsappUrl(defaultQuoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
            >
              Orçamento Grátis
            </ButtonAnchor>
          </div>

          {/* Botão menu mobile */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-navy hover:bg-surface-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Menu mobile */}
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-white lg:hidden">
          <Container>
            <nav className="flex flex-col py-3" aria-label="Principal (mobile)">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base font-medium text-ink hover:bg-surface-soft hover:text-royal"
                >
                  {link.label}
                </Link>
              ))}
              <ButtonAnchor
                href={whatsappUrl(defaultQuoteMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="mt-3 w-full"
              >
                Orçamento Grátis pelo WhatsApp
              </ButtonAnchor>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
