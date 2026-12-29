# Jbit: site institucional

Site em [Astro](https://astro.build). Marca em laranja, roxo profundo e lilás, com Schibsted Grotesk em todo o
texto. O "bit" é o quadrado: pingos do logo, etapas do processo e marcadores de lista. Tem tema claro e escuro.

## Comandos

| Comando             | Ação                                  |
| :------------------ | :------------------------------------ |
| `npm run dev`       | Servidor local em `localhost:4321`    |
| `npm run build`     | Gera o site estático em `./dist/`     |
| `npm run preview`   | Pré-visualiza o build                 |

## Estrutura

```text
src/
├── config/site.ts          # Dados da empresa: nome, contatos, menu, redes, aviso do topo
├── data/                   # Conteúdo de cada seção (serviços, FAQ, processo...): edite aqui
├── types/index.ts          # Tipos/contratos do conteúdo
├── styles/
│   ├── tokens.css          # Design tokens (cores, fontes, medidas, temas claro/escuro)
│   └── global.css          # Reset, utilitários (.wrap, .section, .split, .grid-4) e faixas de cor (.band*)
├── utils/                  # Helpers puros (links sociais)
├── scripts/theme.ts        # Lógica do botão de tema
├── components/
│   ├── ui/                 # Primitivas reutilizáveis: Button, Heading, Logo, ThemeToggle
│   ├── layout/             # Header, Footer, AnnouncementBar
│   ├── sections/           # Uma seção da página por arquivo (Hero, Services, Faq...)
│   └── illustrations/      # Formas do topo (animadas em scripts/heroShapes.ts com GSAP)
├── layouts/BaseLayout.astro# <head>, SEO, fontes, tema
└── pages/index.astro       # Monta a página compondo as seções
```

### Convenções

- **Conteúdo separado da apresentação**: textos ficam em `src/data` e `src/config`; componentes só renderizam.
- **Tokens centralizados**: cores sempre via variáveis de `tokens.css`; sem hex solto em componente.
- **Estilos com escopo**: cada componente tem seu `<style>`; só o que é compartilhado vai em `global.css`.
- **Laranja com texto escuro**: texto branco sobre o laranja não tem contraste suficiente.
- Nova seção: crie em `components/sections/`, dados em `data/`, tipo em `types/` e adicione em `pages/index.astro`.
