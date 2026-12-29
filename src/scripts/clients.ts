import { gsap } from 'gsap';

/** Segundos que cada empresa fica parada na tela. */
const HOLD = 3;

/**
 * Clientes: mostra uma empresa por vez, dentro de uma forma. A atual sai
 * rolando para um lado enquanto a próxima entra rolando pelo outro. A troca
 * automática para com o mouse em cima, com o foco nos botões, em "Pausar" e
 * fora da tela. Com "reduzir movimento", só troca pelos botões, sem animação.
 */
export function initClients(): void {
  const root = document.querySelector<HTMLElement>('[data-clients]');
  const stage = root?.querySelector<HTMLElement>('[data-clients-stage]');
  if (!root || !stage) return;

  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-clients-${name}]`)!;
  const controls = find('controls');
  const count = find('count');
  const pauseButton = find<HTMLButtonElement>('pause');
  const items = [...stage.children] as HTMLElement[];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  let current = 0;
  let paused = false;
  let hovered = false;
  let visible = false;
  let motion: gsap.core.Timeline | undefined;

  stage.classList.add('is-ready');
  gsap.set(items.slice(1), { autoAlpha: 0 });
  if (items.length < 2) return;

  const canPlay = () =>
    visible && !paused && !hovered && !reduced.matches && !controls.contains(document.querySelector(':focus-visible'));

  const go = (step: number) => {
    motion?.progress(1); // cliques seguidos: termina a troca anterior antes
    const from = items[current];
    current = (current + step + items.length) % items.length;
    const to = items[current];
    count.textContent = `${current + 1} de ${items.length}`;

    if (reduced.matches) {
      gsap.set(from, { autoAlpha: 0 });
      gsap.set(to, { autoAlpha: 1, clearProps: 'transform' });
      return;
    }
    motion = gsap
      .timeline()
      .to(from, { xPercent: -110 * step, rotation: -180 * step, scale: 0.3, autoAlpha: 0, duration: 0.7, ease: 'power2.in' })
      .fromTo(
        to,
        { xPercent: 110 * step, rotation: 180 * step, scale: 0.3, autoAlpha: 0 },
        { xPercent: 0, rotation: 0, scale: 1, autoAlpha: 1, duration: 1, ease: 'back.out(1.2)' },
        0.35,
      );
  };

  // O relógio recomeça a cada troca ou interação, para dar tempo de ler.
  const clock = gsap.delayedCall(HOLD, () => {
    if (canPlay()) go(1);
    restart();
  });
  const restart = () => clock.delay(HOLD + (motion?.isActive() ? motion.duration() : 0)).restart(true);

  const press = (step: number) => () => {
    go(step);
    restart();
  };
  find('prev').addEventListener('click', press(-1));
  find('next').addEventListener('click', press(1));
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    pauseButton.textContent = paused ? 'Continuar' : 'Pausar';
    restart();
  });
  stage.addEventListener('pointerenter', (event) => {
    hovered = event.pointerType !== 'touch';
  });
  stage.addEventListener('pointerleave', () => {
    hovered = false;
    restart();
  });
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    },
    { threshold: 0.4 },
  ).observe(stage);

  const syncPause = () => (pauseButton.hidden = reduced.matches);
  reduced.addEventListener('change', syncPause);
  syncPause();
  count.textContent = `1 de ${items.length}`;
  controls.hidden = false;
}
