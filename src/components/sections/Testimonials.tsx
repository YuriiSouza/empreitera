"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/config/content";
import { Container, SectionHeading } from "@/components/ui";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-accent text-accent" : "text-line"
          }`}
          aria-hidden
        />
      ))}
    </div>
  );
}

/** Iniciais do nome para o avatar. */
function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;

  const go = (dir: number) => setActive((i) => (i + dir + count) % count);

  return (
    <section id="depoimentos" className="scroll-mt-20 bg-surface-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Quem já contratou"
          title="O que dizem nossos clientes"
          subtitle="A confiança de quem já abriu a porta de casa para a gente."
        />

        {/* Destaque (carrossel) — visível em telas menores e como destaque */}
        <div className="relative mx-auto mt-12 max-w-3xl lg:hidden">
          <article className="rounded-2xl border border-line bg-white p-8 shadow-sm">
            <Quote className="h-8 w-8 text-royal/20" aria-hidden />
            <Stars rating={testimonials[active].rating} />
            <p className="mt-4 text-lg leading-relaxed text-ink">
              “{testimonials[active].text}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                {initials(testimonials[active].name)}
              </span>
              <div>
                <p className="font-semibold text-navy">{testimonials[active].name}</p>
                <p className="text-sm text-muted">{testimonials[active].location}</p>
              </div>
            </div>
          </article>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Depoimento anterior"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors hover:border-royal hover:text-royal"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2" role="tablist" aria-label="Selecionar depoimento">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Depoimento ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-royal" : "w-2.5 bg-line"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Próximo depoimento"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-navy transition-colors hover:border-royal hover:text-royal"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Grade completa em telas grandes */}
        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-2">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="flex flex-col rounded-2xl border border-line bg-white p-7 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <Stars rating={t.rating} />
                <Quote className="h-7 w-7 text-royal/15" aria-hidden />
              </div>
              <p className="mt-4 flex-1 leading-relaxed text-ink">“{t.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {initials(t.name)}
                </span>
                <div>
                  <p className="font-semibold text-navy">{t.name}</p>
                  <p className="text-sm text-muted">{t.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
