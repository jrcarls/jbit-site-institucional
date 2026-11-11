import type { SocialLink } from '../types';

/**
 * Mantém só perfis reais: links que apontam apenas para a página inicial da
 * rede (ex.: https://github.com/) são tratados como "ainda não preenchidos".
 */
export const realSocialLinks = (links: SocialLink[]): SocialLink[] =>
  links.filter((l) => {
    try {
      return new URL(l.href).pathname.replace(/\/+$/, '') !== '';
    } catch {
      return false;
    }
  });
