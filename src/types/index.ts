export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  locale: string;
  email: string;
  /** Telefone no formato internacional, ex.: '+55 71 99151-6655'. */
  phone?: string;
  whatsapp?: string;
  /**
   * Endpoint opcional para o formulário de orçamento (ex.: Formspree).
   * Sem ele, o formulário abre o e-mail do visitante já preenchido.
   */
  formEndpoint?: string;
  /** Faixa de aviso no topo. Deixe `undefined` para esconder. */
  announcement?: { text: string; highlight?: string };
  nav: NavLink[];
  social: SocialLink[];
  legal: {
    company: string;
    cnpj?: string;
    city?: string;
    /** Sigla do estado, ex.: 'SP'. */
    region?: string;
  };
}

export interface Stat {
  value: string;
  label: string;
}

export interface Service {
  title: string;
  description: string;
  items: string[];
}

/** Empresa atendida, exibida na seção de clientes. */
export interface Client {
  name: string;
  /** Imagem em public/, ex.: '/clientes/nome.svg'. Sem ela, aparece o nome. */
  logo?: string;
}

/** Projeto real exibido na seção Projetos. */
export interface Project {
  title: string;
  /** Ex.: 'Sistema web' ou 'Aplicativo'. */
  tag: string;
  /** Nome ou descrição do cliente, ex.: 'Clínica odontológica em SP'. */
  client?: string;
  problem: string;
  result: string;
  /** Imagem em public/, ex.: '/projetos/clinica.png' (proporção 16:10). */
  image?: { src: string; alt: string };
  /** Endereço público do projeto. */
  url?: string;
  /** Depoimento real, publicado com autorização do cliente. */
  testimonial?: { quote: string; author: string };
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
