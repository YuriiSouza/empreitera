"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Send } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl, defaultQuoteMessage } from "@/lib/whatsapp";
import { services } from "@/config/services";
import { Container, SectionHeading, ButtonAnchor } from "@/components/ui";

export function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `Olá, ${site.name}! Gostaria de um orçamento.`,
      ``,
      `*Nome:* ${form.name || "—"}`,
      `*Telefone:* ${form.phone || "—"}`,
      `*Serviço:* ${form.service || "—"}`,
      `*Descrição:* ${form.message || "—"}`,
    ];
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const field =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-muted/70 focus:border-royal focus:outline-none";

  return (
    <section id="orcamento" className="scroll-mt-20 bg-surface-soft py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Vamos começar"
          title="Solicite seu orçamento"
          subtitle="A forma mais rápida é pelo WhatsApp. Prefere deixar os dados? Preencha o formulário e enviaremos a conversa já organizada."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Atalho WhatsApp */}
          <div className="flex flex-col justify-center rounded-2xl border border-line bg-navy p-8 text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-whatsapp">
              <MessageCircle className="h-7 w-7" aria-hidden />
            </span>
            <h3 className="mt-5 text-2xl font-bold">Prefere falar agora?</h3>
            <p className="mt-3 text-white/80">
              Clique no botão e fale direto com a gente. Respondemos rápido,
              dentro do horário de atendimento.
            </p>
            <ButtonAnchor
              href={whatsappUrl(defaultQuoteMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
              className="mt-6 w-full"
            >
              Solicitar Orçamento via WhatsApp
            </ButtonAnchor>
            <p className="mt-4 text-center text-sm text-white/60">
              ou ligue para {site.phone}
            </p>
          </div>

          {/* Formulário */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-white p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                  Nome
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Seu nome"
                />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                  Telefone / WhatsApp
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className={field}
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy">
                Tipo de serviço
              </label>
              <select
                id="service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className={field}
              >
                <option value="">Selecione…</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
                Descreva o que precisa
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="Ex.: tenho um vazamento embaixo da pia da cozinha…"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-royal-dark hover:shadow-md active:translate-y-px"
            >
              <Send className="h-5 w-5" aria-hidden />
              Enviar pelo WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-muted">
              Ao enviar, abriremos o WhatsApp com sua mensagem já preenchida.
            </p>
          </form>
        </div>
      </Container>
    </section>
  );
}
