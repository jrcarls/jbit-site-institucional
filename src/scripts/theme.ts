const STORAGE_KEY = 'theme';
type Theme = 'light' | 'dark';

const read = (): Theme | null => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
};

const apply = (theme: Theme): void => {
  document.documentElement.dataset.theme = theme;
};

export function initThemeToggle(): void {
  const systemLight = matchMedia('(prefers-color-scheme: light)');
  const system = (): Theme => (systemLight.matches ? 'light' : 'dark');

  // Escolha manual do visitante; null = segue o sistema.
  let chosen = read();
  apply(chosen ?? system());

  // Sem escolha manual, acompanha o sistema mesmo com a página aberta.
  systemLight.addEventListener('change', () => {
    if (!chosen) apply(system());
  });

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      chosen = (chosen ?? system()) === 'dark' ? 'light' : 'dark';
      apply(chosen);
      try {
        localStorage.setItem(STORAGE_KEY, chosen);
      } catch {
        /* armazenamento indisponível: mantém só até recarregar a página */
      }
    });
  });
}
