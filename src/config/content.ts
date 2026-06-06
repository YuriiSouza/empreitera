import {
  Clock,
  ShieldCheck,
  Sparkles,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";

/** Diferenciais exibidos na seção "Por que nos escolher?". */
export type Differential = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const differentials: Differential[] = [
  {
    icon: Clock,
    title: "Pontualidade",
    description:
      "Combinamos um horário e cumprimos. Seu tempo é tão importante quanto o serviço.",
  },
  {
    icon: BadgeCheck,
    title: "Profissionais qualificados",
    description:
      "Equipe experiente e de confiança para entrar na sua casa com tranquilidade.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia do serviço",
    description:
      "Todo trabalho tem garantia. Se algo não ficou certo, voltamos para resolver.",
  },
  {
    icon: Sparkles,
    title: "Limpeza pós-serviço",
    description:
      "Deixamos o ambiente limpo e organizado, como estava antes — só que consertado.",
  },
];

/** Etapas do processo "Como funciona". */
export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Contato",
    description:
      "Você nos chama pelo WhatsApp e conta o que precisa. Rápido e sem compromisso.",
  },
  {
    number: "02",
    title: "Orçamento",
    description:
      "Avaliamos o serviço e passamos um orçamento claro, sem surpresas no final.",
  },
  {
    number: "03",
    title: "Execução",
    description:
      "No dia e horário combinados, fazemos o serviço com capricho e segurança.",
  },
  {
    number: "04",
    title: "Finalização",
    description:
      "Entregamos tudo funcionando, limpo e com garantia. Sua satisfação em primeiro lugar.",
  },
];

/** Depoimentos de clientes. */
export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mariana Alves",
    location: "Cliente residencial",
    rating: 5,
    text: "Resolveram um vazamento que outros não conseguiram. Chegaram na hora, explicaram tudo e ainda deixaram o banheiro limpo. Recomendo demais!",
  },
  {
    name: "Carlos Eduardo",
    location: "Apartamento",
    rating: 5,
    text: "Contratei para troca de tomadas e instalação de luminárias. Trabalho impecável e preço justo. Já virou meu faz-tudo de confiança.",
  },
  {
    name: "Patrícia Souza",
    location: "Casa",
    rating: 5,
    text: "Montaram todos os móveis da mudança em um dia. Educados, rápidos e sem deixar bagunça. Valeu cada centavo.",
  },
  {
    name: "Roberto Lima",
    location: "Cliente residencial",
    rating: 5,
    text: "Fizeram a pintura da sala e o reparo de algumas trincas. Ficou perfeito e protegeram todos os móveis. Profissionais de verdade.",
  },
];

/** Perguntas frequentes (página de Serviços). */
export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Vocês emitem nota fiscal?",
    answer:
      "Sim. Mediante solicitação, emitimos nota fiscal do serviço prestado. Basta avisar no momento do orçamento.",
  },
  {
    question: "Qual é a garantia do serviço?",
    answer:
      "Todos os nossos serviços têm garantia. Se algo apresentar problema relacionado ao trabalho realizado, retornamos para corrigir sem custo adicional.",
  },
  {
    question: "Vocês atendem emergências?",
    answer:
      "Atendemos chamados urgentes sempre que possível, como vazamentos e quedas de energia. Fale conosco pelo WhatsApp e verificamos a disponibilidade na hora.",
  },
  {
    question: "Como funciona o orçamento? É cobrado?",
    answer:
      "O orçamento é gratuito e sem compromisso. Você descreve o que precisa e passamos o valor antes de iniciar qualquer serviço.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer:
      "Aceitamos as principais formas de pagamento: dinheiro, Pix, cartão de débito e crédito. Combine os detalhes no fechamento do orçamento.",
  },
  {
    question: "Quais regiões vocês atendem?",
    answer:
      "Atendemos toda a região informada no site. Em caso de dúvida sobre o seu bairro, é só perguntar pelo WhatsApp.",
  },
];
