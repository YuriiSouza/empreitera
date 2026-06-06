import type { LucideIcon } from "lucide-react";
import {
  Zap,
  Droplets,
  PaintRoller,
  Hammer,
  Wrench,
  Layers,
  Sofa,
  DoorOpen,
} from "lucide-react";

/** Serviço individual dentro de uma categoria. */
export type ServiceItem = {
  title: string;
  description: string;
};

/** Categoria de serviço (Elétrica, Hidráulica, etc.). */
export type ServiceCategory = {
  slug: string;
  icon: LucideIcon;
  title: string;
  /** Descrição curta usada nos cards da Home. */
  short: string;
  /** Lista detalhada de tarefas (página de Serviços). */
  items: ServiceItem[];
};

export const services: ServiceCategory[] = [
  {
    slug: "eletrica",
    icon: Zap,
    title: "Elétrica",
    short:
      "Instalações e reparos elétricos com segurança: tomadas, disjuntores, chuveiros e luminárias.",
    items: [
      { title: "Troca de chuveiro e resistência", description: "Instalação e substituição com fiação adequada." },
      { title: "Instalação de tomadas e interruptores", description: "Novos pontos ou troca dos existentes." },
      { title: "Troca de disjuntores e quadro de luz", description: "Correção de quedas de energia e sobrecarga." },
      { title: "Instalação de luminárias e lustres", description: "Pendentes, spots e iluminação de LED." },
      { title: "Identificação de curto-circuito", description: "Diagnóstico e reparo de fugas de corrente." },
    ],
  },
  {
    slug: "hidraulica",
    icon: Droplets,
    title: "Hidráulica",
    short:
      "Vazamentos, entupimentos e instalações. Resolvemos do pingo na torneira ao cano estourado.",
    items: [
      { title: "Reparo de vazamentos", description: "Torneiras, registros, sifões e tubulações." },
      { title: "Desentupimento de pias e ralos", description: "Cozinha, banheiro e área de serviço." },
      { title: "Instalação de torneiras e chuveiros", description: "Misturadores, duchas e registros." },
      { title: "Troca de caixa acoplada e vaso", description: "Reparo de descarga e válvulas." },
      { title: "Instalação de máquina de lavar", description: "Pontos de água e esgoto." },
    ],
  },
  {
    slug: "pintura",
    icon: PaintRoller,
    title: "Pintura",
    short:
      "Pintura interna e externa com acabamento limpo e proteção do ambiente do começo ao fim.",
    items: [
      { title: "Pintura de paredes e tetos", description: "Interna e externa, residencial e comercial." },
      { title: "Reparo de trincas e rachaduras", description: "Massa corrida, gesso e lixamento." },
      { title: "Textura e efeitos decorativos", description: "Grafiato, cimento queimado e mais." },
      { title: "Pintura de portas e portões", description: "Esmalte sintético e antiferrugem." },
    ],
  },
  {
    slug: "pisos",
    icon: Layers,
    title: "Pisos e Revestimentos",
    short:
      "Assentamento e reparo de pisos, azulejos e rejunte com nivelamento preciso.",
    items: [
      { title: "Assentamento de pisos e azulejos", description: "Porcelanato, cerâmica e laminado." },
      { title: "Troca de peças quebradas", description: "Substituição sem retrabalho no ambiente." },
      { title: "Aplicação e troca de rejunte", description: "Renovação e impermeabilização." },
      { title: "Nivelamento de contrapiso", description: "Base correta antes do revestimento." },
    ],
  },
  {
    slug: "alvenaria",
    icon: Hammer,
    title: "Alvenaria e Pequenas Obras",
    short:
      "Pequenos reparos de alvenaria, reboco e acabamentos para deixar tudo no lugar.",
    items: [
      { title: "Reparo de reboco e chapisco", description: "Correção de paredes danificadas." },
      { title: "Levantamento de pequenas paredes", description: "Divisórias e fechamentos." },
      { title: "Instalação de soleiras e rodapés", description: "Acabamento de portas e pisos." },
      { title: "Impermeabilização de áreas úmidas", description: "Banheiros, lavanderias e lajes." },
    ],
  },
  {
    slug: "montagem",
    icon: Sofa,
    title: "Montagem de Móveis",
    short:
      "Montagem e desmontagem de móveis com cuidado, sem peças sobrando nem riscos.",
    items: [
      { title: "Montagem de móveis planejados e prontos", description: "Guarda-roupas, cômodas e racks." },
      { title: "Desmontagem para mudança", description: "Embalagem e remontagem no destino." },
      { title: "Fixação de prateleiras e suportes", description: "TV, quadros e nichos na parede." },
    ],
  },
  {
    slug: "portas-janelas",
    icon: DoorOpen,
    title: "Portas e Janelas",
    short:
      "Ajuste, troca e instalação de fechaduras, dobradiças, portas e janelas.",
    items: [
      { title: "Troca de fechaduras e maçanetas", description: "Portas internas, externas e de correr." },
      { title: "Ajuste de portas e janelas", description: "Alinhamento e regulagem de dobradiças." },
      { title: "Instalação de portas novas", description: "Madeira, alumínio e batentes." },
    ],
  },
  {
    slug: "geral",
    icon: Wrench,
    title: "Manutenção Geral",
    short:
      "Aquela lista de pequenos consertos da casa resolvida de uma só vez.",
    items: [
      { title: "Pequenos reparos em geral", description: "Tudo que precisa de uma mão profissional." },
      { title: "Instalação de varais e acessórios", description: "Banheiro, cozinha e lavanderia." },
      { title: "Vedação e calafetagem", description: "Box, pias e janelas contra infiltração." },
    ],
  },
];

/** Apenas as categorias destacadas na Home (hero + grade resumida). */
export const featuredServices = services.slice(0, 6);
