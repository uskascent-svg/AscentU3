import { useEffect, useRef } from 'react';

// All mutations affect decorative layers, never accessible names or layout.
export function useGlitchEffects() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set<number>();
    const headlineTargets = Array.from(root.querySelectorAll<HTMLElement>('h1, h2, h3, h4, .footer-brand'));
    const glitchTargets = root.querySelectorAll<HTMLElement>('h1, h2, h3, h4, .hero-role, .brand-tagline, .footer-brand');
    glitchTargets.forEach(element => {
      element.dataset.glitch = 'true';
      element.dataset.text = element.textContent?.trim().replace(/\s+/g, ' ') ?? '';
    });
    const tagline = root.querySelector<HTMLElement>('[data-tagline]');
    const original = tagline?.textContent ?? '';
    const hero = root.querySelector<HTMLElement>('.hero');
    function later(callback: () => void, delay: number) {
      const timer = window.setTimeout(() => { timers.delete(timer); callback(); }, delay);
      timers.add(timer);
    }
    const headlineObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting || element.dataset.typed === 'true') return;
        if (motion.matches) {
          element.dataset.typed = 'true';
          return;
        }
        const textLength = Math.max(12, Math.min(64, element.dataset.text?.length ?? element.textContent?.length ?? 24));
        const duration = Math.min(2200, Math.max(720, textLength * 32));
        element.style.setProperty('--typing-steps', String(textLength));
        element.style.setProperty('--typing-duration', `${duration}ms`);
        element.dataset.typing = 'true';
        later(() => {
          element.removeAttribute('data-typing');
          element.dataset.typed = 'true';
          element.style.removeProperty('--typing-steps');
          element.style.removeProperty('--typing-duration');
        }, duration + 120);
      });
    }, { rootMargin: '80px 0px -8% 0px', threshold: 0.1 });
    headlineTargets.forEach(element => headlineObserver.observe(element));
    function burst(element: HTMLElement) {
      if (motion.matches || document.hidden || element.hasAttribute('data-burst')) return;
      element.dataset['burst'] = Math.random() > .5 ? 'a' : 'b';
      later(() => element.removeAttribute('data-burst'), 480);
    }
    function interact(event: Event) {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-glitch]');
      if (!element || !root?.contains(element)) return;
      const previous = (event as MouseEvent | FocusEvent).relatedTarget;
      if (previous instanceof Node && element.contains(previous)) return;
      burst(element);
    }
    function stop() {
      timers.forEach(timer => window.clearTimeout(timer));
      timers.clear();
      root?.querySelectorAll('[data-burst]').forEach(element => element.removeAttribute('data-burst'));
      root?.querySelectorAll('[data-typing], [data-typed]').forEach(element => {
        element.removeAttribute('data-typing');
        element.removeAttribute('data-typed');
        (element as HTMLElement).style.removeProperty('--typing-steps');
        (element as HTMLElement).style.removeProperty('--typing-duration');
      });
      if (tagline) tagline.textContent = original;
    }
    // CSS owns continuous motion; pause sections outside the viewport to save work.
    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.removeAttribute('data-motion');
        else entry.target.setAttribute('data-motion', 'paused');
      });
    }, { rootMargin: '100px' });
    root.querySelectorAll('.hero, .section, .footer').forEach(element => visibility.observe(element));
    function tabVisibility() {
      root?.toggleAttribute('data-motion-paused', document.hidden);
    }
    function start() {
      stop();
      if (motion.matches) return;
      later(() => {
        const title = root?.querySelector<HTMLElement>('#hero-title');
        if (title) burst(title);
        const brand = root?.querySelector<HTMLElement>('.brand');
        if (brand) burst(brand);
        if (hero) burst(hero);
        const symbols = '01/<>_#';
        let frame = 0;
        function reveal() {
          if (!tagline || motion.matches) return;
          frame += 1;
          const settled = Math.ceil(original.length * frame / 10);
          tagline.textContent = [...original].map((char, index) => index < settled || char === ' ' ? char : symbols[Math.floor(Math.random() * symbols.length)]).join('');
          if (frame < 10) later(reveal, 65);
          else tagline.textContent = original;
        }
        reveal();

        // Irregular ambient bursts make the glitch visible without constant flicker.
        function ambientGlitch() {
          if (motion.matches || document.hidden) return;
          const activeRoot = rootRef.current;
          if (!activeRoot) return;
          const targets = Array.from(activeRoot.querySelectorAll<HTMLElement>('[data-glitch]'))
            .filter(element => !element.closest('[data-motion="paused"]'));
          if (targets.length) {
            const target = targets[Math.floor(Math.random() * targets.length)];
            if (target) burst(target);
          }
          later(ambientGlitch, 1800 + Math.random() * 2600);
        }
        later(ambientGlitch, 900);
      }, 180);
    }
    root.addEventListener('pointerover', interact);
    root.addEventListener('focusin', interact);
    motion.addEventListener('change', start);
    document.addEventListener('visibilitychange', tabVisibility);
    tabVisibility();
    start();
    return () => {
      stop();
      root.removeEventListener('pointerover', interact);
      root.removeEventListener('focusin', interact);
      motion.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', tabVisibility);
      visibility.disconnect();
      headlineObserver.disconnect();
      root.removeAttribute('data-motion-paused');
      root.querySelectorAll('[data-motion]').forEach(element => element.removeAttribute('data-motion'));
    };
  }, []);
  return rootRef;
}
