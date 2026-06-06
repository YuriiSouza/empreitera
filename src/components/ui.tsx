import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Largura máxima padrão e respiro lateral consistente em todo o site. */
export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

type ButtonVariant = "primary" | "whatsapp" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-royal text-white shadow-sm hover:bg-royal-dark hover:shadow-md active:translate-y-px",
  whatsapp:
    "bg-whatsapp text-white shadow-sm hover:bg-whatsapp-dark hover:shadow-md active:translate-y-px",
  outline:
    "border border-line bg-white text-navy hover:border-royal hover:text-royal",
  ghost: "text-navy hover:text-royal",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

function classes(variant: ButtonVariant, size: ButtonSize, extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

/** Link estilizado como botão (uso interno com next/link). */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <Link className={classes(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

/** Link externo (WhatsApp, mapa) estilizado como botão. */
export function ButtonAnchor({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ComponentProps<"a"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <a className={classes(variant, size, className)} {...props}>
      {children}
    </a>
  );
}

/** Cabeçalho de seção: rótulo, título e subtítulo, centralizado por padrão. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const alignment =
    align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span className="inline-block text-sm font-semibold uppercase tracking-wider text-royal">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>
      )}
    </div>
  );
}
