import type { Project } from '../types';

/**
 * Projetos reais. Com a lista vazia, a seção e o link do menu não aparecem.
 * Use só dados verdadeiros e autorizados pelo cliente. Modelo:
 *
 * {
 *   title: 'Nome do projeto',
 *   tag: 'Sistema web',
 *   client: 'Nome ou segmento do cliente',
 *   problem: 'O que o cliente precisava resolver.',
 *   result: 'O que mudou depois da entrega.',
 *   image: { src: '/projetos/nome.png', alt: 'Tela inicial do sistema' },
 *   url: 'https://exemplo.com.br',
 *   testimonial: { quote: 'Texto do depoimento.', author: 'Nome, cargo' },
 * }
 */
export const projects: Project[] = [];
