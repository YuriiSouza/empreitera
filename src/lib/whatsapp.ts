import { site } from "@/config/site";

/**
 * Monta o link do WhatsApp (wa.me) com uma mensagem pré-preenchida.
 *
 * @param message Texto que já vem digitado para o cliente. Se omitido,
 *                usa uma mensagem padrão de orçamento.
 */
export function whatsappUrl(message?: string): string {
  const text =
    message ??
    `Olá, ${site.name}! Gostaria de solicitar um orçamento.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Mensagem padrão para o CTA principal. */
export const defaultQuoteMessage = `Olá, ${site.name}! Gostaria de solicitar um orçamento.`;

/**
 * Mensagem específica para um serviço/categoria.
 * Ex.: "Olá, Reparos Express! Preciso de um orçamento para Elétrica."
 */
export function quoteForService(serviceTitle: string): string {
  return `Olá, ${site.name}! Preciso de um orçamento para ${serviceTitle}.`;
}
