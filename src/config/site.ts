import type { SiteConfig } from '../types';

/**
 * Configuração global da empresa. Altere aqui nome, contatos e navegação;
 * todos os componentes leem deste arquivo.
 */
export const site: SiteConfig = {
  name: 'Jbit',
  logo: { first: 'J', second: 'bit' },
  title: 'Jbit | Software house: sites, sistemas e apps sob medida',
  description:
    'A Jbit é uma software house que cria sites, sistemas web, aplicativos e automações com IA sob medida. Valor fechado e evolução toda semana.',
  url: 'https://jbit.dev.br',
  locale: 'pt-BR',
  email: 'contato@jbit.dev.br',
  // Telefone nos dados para o Google. Deixe undefined para não divulgar.
  phone: undefined,
  // Ex.: 'https://wa.me/5571999999999'. Deixe undefined para ocultar o botão.
  whatsapp: undefined,
  // Ex.: 'https://formspree.io/f/xxxxxxx'. Deixe vazio para usar o e-mail.
  formEndpoint: 'https://formspree.io/f/xbgonoeb',
  // Faixa de aviso no topo. Ex.: { text: 'Agenda aberta para', highlight: '2027' }
  announcement: undefined,
  nav: [
    { label: 'Serviços', href: '#servicos' },
    { label: 'Como trabalhamos', href: '#processo' },
    { label: 'Quem somos', href: '#sobre' },
    { label: 'Dúvidas', href: '#duvidas' },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  legal: {
    company: 'Jbit Desenvolvimento de Software LTDA',
    cnpj: '68.758.411/0001-84',
    city: 'São Paulo',
    region: 'SP',
  },
};
