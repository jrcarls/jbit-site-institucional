import { gsap } from 'gsap';

/**
 * Como cada forma se move:
 *   from    de onde ela chega na entrada (unidades do SVG, que tem 478 de largura)
 *   depth   quanto acompanha o cursor (negativo = sentido contrário)
 *   spin    giro no clique; sempre termina com a mesma silhueta
 *   roll    giro até o topo sair da tela
 *   origin  centro de giro (no triângulo, o centro fica a 2/3 da altura)
 */
const motion = {
  square: { from: { x: 320, y: -120 }, depth: -26, spin: 90, roll: 90, origin: '50% 50%' },
  circle: { from: { x: -120, y: -320 }, depth: 34, spin: 0, roll: 0, origin: '50% 50%' },
  triangle: { from: { x: -120, y: 320 }, depth: 58, spin: 120, roll: -120, origin: '50% 66.6667%' },
};

/** Quanto o círculo sobe com a rolagem, já que girar não aparece nele. */
const CIRCLE_RISE = -90;

/**
 * Formas do topo: entram uma a uma, acompanham o cursor em profundidades
 * diferentes, vêm para a frente girando no clique e se movem com a rolagem.
 */
export function initHeroShapes(): void {
  const svg = document.querySelector<SVGSVGElement>('[data-hero-shapes]');
  const area = svg?.closest<HTMLElement>('section');
  if (!svg || !area) return;

  const shapes = [...svg.querySelectorAll<SVGGElement>('[data-shape]')].map((el) => ({
    el,
    push: el.querySelector<SVGGElement>('[data-push]')!,
    scroll: el.querySelector<SVGGElement>('[data-scroll]')!,
    turn: el.querySelector<SVGPathElement>('[data-turn]')!,
    ...motion[el.dataset.shape as keyof typeof motion],
  }));

  // Com "reduzir movimento", as formas ficam paradas; muda na hora se a opção mudar.
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    svg.classList.remove('is-pending');

    const parts = shapes.map((shape, i) => {
      gsap.set([shape.scroll, shape.turn], { transformOrigin: shape.origin });
      gsap.from(shape.turn, {
        ...shape.from,
        scale: 0.05, // com zero, o GSAP perde o centro de giro
        rotation: -180,
        duration: 1.2,
        delay: i * 0.14,
        ease: 'back.out(1.3)',
      });
      return {
        ...shape,
        angle: 0,
        moveX: gsap.quickTo(shape.push, 'x', { duration: 0.8, ease: 'power3' }),
        moveY: gsap.quickTo(shape.push, 'y', { duration: 0.8, ease: 'power3' }),
        follow: gsap.quickTo(shape.scroll, shape.roll ? 'rotation' : 'y', { duration: 0.6, ease: 'power2' }),
      };
    });

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const box = svg.getBoundingClientRect();
      const ratio = gsap.utils.clamp(-1, 1);
      const x = ratio((event.clientX - box.left - box.width / 2) / (box.width / 2));
      const y = ratio((event.clientY - box.top - box.height / 2) / (box.height / 2));
      parts.forEach((p) => {
        p.moveX(x * p.depth);
        p.moveY(y * p.depth);
      });
    };

    const onLeave = () => {
      parts.forEach((p) => {
        p.moveX(0);
        p.moveY(0);
      });
    };

    const onClick = (event: MouseEvent) => {
      const part = parts.find((p) => p.el.contains(event.target as Node));
      if (!part) return;
      svg.append(part.el); // a última do SVG fica na frente
      part.angle += part.spin;
      gsap
        .timeline()
        .to(part.turn, { x: 0, y: 0, scale: 1.14, duration: 0.2, ease: 'power2.out', overwrite: true })
        .to(part.turn, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)' })
        .to(part.turn, { rotation: part.angle, duration: 0.7, ease: 'back.out(1.6)' }, 0);
    };

    const onScroll = () => {
      const progress = gsap.utils.clamp(0, 1, window.scrollY / area.offsetHeight);
      parts.forEach((p) => p.follow((p.roll || CIRCLE_RISE) * progress));
    };

    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerleave', onLeave);
    svg.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerleave', onLeave);
      svg.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  });
}
