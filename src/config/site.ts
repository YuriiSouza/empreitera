/**
 * ============================================================================
 *  CONFIGURAÇÃO CENTRAL DO SITE
 * ============================================================================
 *  Troque os valores abaixo pelos dados reais da empresa.
 *  Tudo que é "placeholder" está marcado com  // TODO  para facilitar a busca.
 * ============================================================================
 */

export const site = {
  /** Nome da empresa exibido no site inteiro. */
  name: "Reparos Express", // TODO: nome real da empresa
  /** Slogan curto usado no header / rodapé. */
  tagline: "Reparos e manutenção para o seu lar",
  /** Região/cidade de atuação (aparece no hero e no rodapé). */
  region: "Sua Cidade e Região", // TODO: cidade/região real

  /**
   * WhatsApp em formato internacional, SOMENTE NÚMEROS.
   * Ex.: Brasil (55) + DDD (11) + número (900000000) => "5511900000000"
   */
  whatsapp: "5511900000000", // TODO: número real do WhatsApp

  /** Telefone exibido (formatação livre). */
  phone: "(11) 90000-0000", // TODO: telefone real
  /** E-mail de contato. */
  email: "contato@reparosexpress.com.br", // TODO: e-mail real

  /** Endereço exibido no rodapé / seção de localização. */
  address: "Rua Exemplo, 123 — Bairro, Sua Cidade - UF", // TODO: endereço real

  /** Horário de funcionamento. */
  hours: "Seg a Sáb, das 8h às 18h",

  /** Redes sociais. Deixe a string vazia ("") para esconder o ícone. */
  social: {
    instagram: "https://instagram.com/", // TODO
    facebook: "https://facebook.com/", // TODO
  },

  /**
   * Consulta usada no mapa do Google (pode ser endereço ou "cidade, UF").
   * Não exige chave de API.
   */
  mapsQuery: "Sua Cidade, UF", // TODO: endereço/cidade real
} as const;

export type Site = typeof site;
