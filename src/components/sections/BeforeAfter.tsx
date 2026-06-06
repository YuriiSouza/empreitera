"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui";

/**
 * Itens da galeria. Para usar fotos reais, coloque as imagens em /public
 * e preencha `beforeSrc` / `afterSrc` (ex.: "/galeria/banheiro-antes.jpg").
 * Sem imagens, o componente mostra um placeholder estilizado.
 */
type GalleryItem = {
  label: string;
  tone: string; // cor do placeholder "depois"
  beforeSrc?: string;
  afterSrc?: string;
};

const items: GalleryItem[] = [
  { label: "Reforma de banheiro", tone: "#0056b3" },
  { label: "Pintura de sala", tone: "#1b365d" },
  { label: "Troca de piso", tone: "#2a4d7a" },
];

/** Placeholder usado quando não há foto real. */
function Placeholder({
  variant,
  label,
  tone,
}: {
  variant: "antes" | "depois";
  label: string;
  tone: string;
}) {
  const isAfter = variant === "depois";
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center"
      style={{
        background: isAfter
          ? `linear-gradient(135deg, ${tone}, ${tone}cc)`
          : "linear-gradient(135deg, #9aa5b1, #6b7480)",
      }}
    >
      <span
        className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
          isAfter ? "bg-white/90 text-navy" : "bg-black/30 text-white"
        }`}
      >
        {variant}
      </span>
      <span className="mt-3 px-4 text-center text-sm font-medium text-white/90">
        {label}
      </span>
    </div>
  );
}

function Slider({ item }: { item: GalleryItem }) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="relative aspect-[4/3] select-none">
        {/* Camada "depois" (fundo) */}
        <div className="absolute inset-0">
          {item.afterSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.afterSrc}
              alt={`Depois — ${item.label}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Placeholder variant="depois" label={item.label} tone={item.tone} />
          )}
        </div>

        {/* Camada "antes" (recortada pela posição via clip-path) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {item.beforeSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.beforeSrc}
              alt={`Antes — ${item.label}`}
              className="h-full w-full object-cover"
            />
          ) : (
            <Placeholder variant="antes" label={item.label} tone={item.tone} />
          )}
        </div>

        {/* Linha divisória + alça */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 flex items-center"
          style={{ left: `calc(${pos}% - 1px)` }}
        >
          <div className="h-full w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]" />
          <div className="absolute left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-white text-royal shadow-md">
            <MoveHorizontal className="h-5 w-5" aria-hidden />
          </div>
        </div>

        {/* Controle acessível (teclado + arraste) */}
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar antes e depois — ${item.label}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="px-4 py-3 text-center text-sm font-medium text-navy">
        {item.label}
      </figcaption>
    </figure>
  );
}

export function BeforeAfter() {
  return (
    <section id="galeria" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Resultados reais"
          title="Antes e depois"
          subtitle="Arraste a alça para comparar. Nada constrói mais confiança do que ver o trabalho pronto."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <Slider key={item.label} item={item} />
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          As imagens acima são ilustrativas. Substitua pelos seus trabalhos reais
          na pasta <code className="rounded bg-surface-soft px-1.5 py-0.5">/public</code>.
        </p>
      </Container>
    </section>
  );
}
