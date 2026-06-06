# Reparos Express — Site institucional (faz-tudo)

Site moderno e responsivo para empresa de **reparos e manutenção residencial**,
feito com **Next.js 16 (App Router)**, **TypeScript** e **Tailwind CSS v4**.

Duas páginas:

- **`/`** — Landing page: hero, serviços, diferenciais, antes/depois, depoimentos, mapa.
- **`/servicos`** — Serviços detalhados, "como funciona", formulário/WhatsApp e FAQ.

## Como rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run start    # roda o build
```

## ✏️ Personalização (o que trocar)

Quase tudo que muda de empresa para empresa está **centralizado em poucos arquivos**.
Procure pelos comentários `// TODO`.

| O que mudar | Arquivo |
|---|---|
| Nome, WhatsApp, telefone, e-mail, endereço, região, redes sociais, mapa | `src/config/site.ts` |
| Lista de serviços e tarefas de cada categoria | `src/config/services.ts` |
| Diferenciais, etapas do processo, depoimentos e FAQ | `src/config/content.ts` |
| Cores da marca (azul marinho, royal, laranja) | `src/app/globals.css` (bloco `@theme`) |

### WhatsApp

O número fica em `src/config/site.ts` no campo `whatsapp`, em formato
internacional e **somente números** (ex.: `5511900000000` = Brasil + DDD + número).
O botão flutuante, os CTAs e o formulário usam esse número automaticamente.

### Fotos "Antes e Depois"

As imagens atuais são placeholders. Para usar fotos reais:

1. Coloque as imagens em `public/` (ex.: `public/galeria/banheiro-antes.jpg`).
2. Em `src/components/sections/BeforeAfter.tsx`, preencha `beforeSrc` e `afterSrc`
   de cada item da lista `items`.

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx          # header, footer, botão flutuante, SEO
│  ├─ page.tsx            # Home
│  └─ servicos/page.tsx   # Serviços detalhados
├─ components/
│  ├─ ui.tsx              # Container, botões, títulos de seção
│  ├─ Header.tsx          # navegação fixa (sticky)
│  ├─ Footer.tsx
│  ├─ WhatsAppFloat.tsx   # botão flutuante
│  └─ sections/           # blocos de cada seção
├─ config/                # textos e dados (editar aqui)
└─ lib/whatsapp.ts        # geração dos links do WhatsApp
```

## Recursos

- 📱 Responsivo (desktop e mobile) com menu mobile.
- 🟢 Botão flutuante de WhatsApp com mensagem pré-preenchida e pulso sutil.
- 📌 Header fixo (sticky).
- 🖼️ Galeria "Antes e Depois" interativa (arraste para comparar).
- ⭐ Depoimentos e diferenciais.
- 🗺️ Mapa do Google embutido (sem necessidade de chave de API).
- ♿ Acessibilidade: foco visível, navegação por teclado, `prefers-reduced-motion`.
- 🔎 SEO: metadata, Open Graph e páginas estáticas.
