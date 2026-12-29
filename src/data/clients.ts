import type { Client } from '../types';

/**
 * Empresas que a Jbit já atendeu, uma por vez, na seção abaixo do topo.
 * Use só clientes reais que autorizaram a citação. Sem `logo`, aparece o nome.
 *
 * O logo fica em public/clientes/ e precisa ter fundo transparente (SVG ou PNG):
 * ele é exibido em uma cor só, escura ou branca conforme a forma.
 *
 * { name: 'Nome da empresa', logo: '/clientes/nome-da-empresa.svg' },
 */
export const clients: Client[] = [
  { name: 'FG&B Advogados' },
  { name: 'Confeitaria El Shamah' },
  { name: 'Colmeia Club' },
  { name: 'Dev Key Solutions' },
];
