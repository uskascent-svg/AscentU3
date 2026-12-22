import { useEffect, useRef } from 'react';

// Headline animation changes only decorative text wrappers; original text remains readable.
export function useGlitchEffects() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const appRoot = root;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timers = new Set<number>();
    const headlineTargets = Array.from(appRoot.querySelectorAll<HTMLElement>('h1, h2, h3, h4, .footer-brand'));
    const glitchTargets = appRoot.querySelectorAll<HTMLElement>('h1, h2, h3, h4, .hero-role, .brand-tagline, .footer-brand');

    function later(callback: () => void, delay: number) {
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        callback();
      }, delay);
      timers.add(timer);
    }

    function prepareHeadlineCharacters(element: HTMLElement) {
      if (element.dataset.charactersPrepared === 'true') return;
      element.dataset.glitch = 'true';
      element.dataset.text = element.textContent?.trim().replace(/\\s+/g, ' ') ?? '';

      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      let node = walker.nextNode();
      while (node) {
        if (node.textContent) textNodes.push(node as Text);
        node = walker.nextNode();
      }

      textNodes.forEach(textNode => {
        const fragment = document.createDocumentFragment();
        for (const character of Array.from(textNode.textContent ?? '')) {
          if (/\\s/.test(character)) {
            fragment.appendChild(document.createTextNode(character));
          } else {
            const span = document.createElement('span');
            span.className = 'typing-char';
            span.textContent = character;
            span.setAttribute('aria-hidden', 'true');
            fragment.appendChild(span);
          }
        }
        textNode.replaceWith(fragment);
      });

      element.dataset.charactersPrepared = 'true';
    }

    headlineTargets.forEach(prepareHeadlineCharacters);

    function setCharactersVisible(element: HTMLElement, visible: boolean) {
      element.querySelectorAll<HTMLElement>('.typing-char').forEach(character => {
        character.dataset.charVisible = String(visible);
      });
    }

    function revealHeadline(element: HTMLElement) {
      if (element.dataset.typed === 'true' || element.dataset.typing === 'active') return;
      if (motion.matches) {
        setCharactersVisible(element, true);
        element.removeAttribute('data-typing');
        element.dataset.typed = 'true';
        return;
      }

      const characters = Array.from(element.querySelectorAll<HTMLElement>('.typing-char'));
      if (!characters.length) {
        element.dataset.typed = 'true';
        return;
      }

      element.dataset.typing = 'active';
      let elapsed = 120;
      characters.forEach((character, index) => {
        const previous = characters[index - 1]?.textContent ?? '';
        const current = character.textContent ?? '';
        // Medium pace with small natural variations and longer pauses after punctuation.
        const variation = (index * 17 + characters.length * 11) % 23;
        elapsed += 42 + variation;
        if (/[,.!?;:]/.test(previous)) elapsed += 170 + (index % 4) * 35;
        else if (previous === '—' || previous === '-') elapsed += 90;
        if (index > 0 && index % 38 === 0) elapsed += 180;
        const revealAt = elapsed;
        later(() => {
          character.dataset.charVisible = 'true';
          if (character === characters[characters.length - 1]) {
            element.removeAttribute('data-typing');
            element.dataset.typed = 'true';
          }
        }, revealAt);
      });
    }

    function resetHeadlines(show: boolean) {
      headlineTargets.forEach(element => {
        element.removeAttribute('data-typed');
        if (show) element.removeAttribute('data-typing');
        else element.dataset.typing = 'pending';
        setCharactersVisible(element, show);
      });
    }

    glitchTargets.forEach(element => {
      if (!element.dataset.glitch) element.dataset.glitch = 'true';
      if (!element.dataset.text) element.dataset.text = element.textContent?.trim().replace(/\\s+/g, ' ') ?? '';
    });

    const tagline = appRoot.querySelector<HTMLElement>('[data-tagline]');
    const original = tagline?.textContent ?? '';
    const hero = appRoot.querySelector<HTMLElement>('.hero');

    const headlineObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) revealHeadline(entry.target as HTMLElement);
      });
    }, { rootMargin: '80px 0px -8% 0px', threshold: 0.1 });
    headlineTargets.forEach(element => headlineObserver.observe(element));

    function burst(element: HTMLElement) {
      if (motion.matches || document.hidden || element.hasAttribute('data-burst')) return;
      element.dataset.burst = Math.random() > .5 ? 'a' : 'b';
      later(() => element.removeAttribute('data-burst'), 480);
    }

    function interact(event: Event) {
      if (!(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-glitch]');
      if (!element || !appRoot.contains(element)) return;
      const previous = (event as MouseEvent | FocusEvent).relatedTarget;
      if (previous instanceof Node && element.contains(previous)) return;
      burst(element);
    }

    function stop() {
      timers.forEach(timer => window.clearTimeout(timer));
      timers.clear();
      appRoot.querySelectorAll('[data-burst]').forEach(element => element.removeAttribute('data-burst'));
      resetHeadlines(false);
      if (tagline) tagline.textContent = original;
    }

    const visibility = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.removeAttribute('data-motion');
        else entry.target.setAttribute('data-motion', 'paused');
      });
    }, { rootMargin: '100px' });
    appRoot.querySelectorAll('.hero, .section, .footer').forEach(element => visibility.observe(element));

    function tabVisibility() {
      appRoot.toggleAttribute('data-motion-paused', document.hidden);
    }

    function start() {
      stop();
      if (motion.matches) {
        resetHeadlines(true);
        return;
      }

      later(() => {
        const title = appRoot.querySelector<HTMLElement>('#hero-title');
        if (title) burst(title);
        const brand = appRoot.querySelector<HTMLElement>('.brand');
        if (brand) burst(brand);
        if (hero) burst(hero);

        const symbols = '01/<>_#';
        let frame = 0;
        function revealTagline() {
          if (!tagline || motion.matches) return;
          frame += 1;
          const settled = Math.ceil(original.length * frame / 10);
          tagline.textContent = [...original]
            .map((char, index) => index < settled || char === ' ' ? char : symbols[Math.floor(Math.random() * symbols.length)])
            .join('');
          if (frame < 10) later(revealTagline, 65);
          else tagline.textContent = original;
        }
        revealTagline();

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

    appRoot.addEventListener('pointerover', interact);
    appRoot.addEventListener('focusin', interact);
    motion.addEventListener('change', start);
    document.addEventListener('visibilitychange', tabVisibility);
    tabVisibility();
    start();

    return () => {
      stop();
      appRoot.removeEventListener('pointerover', interact);
      appRoot.removeEventListener('focusin', interact);
      motion.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', tabVisibility);
      visibility.disconnect();
      headlineObserver.disconnect();
      appRoot.removeAttribute('data-motion-paused');
      appRoot.querySelectorAll('[data-motion]').forEach(element => element.removeAttribute('data-motion'));
      appRoot.querySelectorAll<HTMLElement>('.typing-char').forEach(character => {
        character.replaceWith(document.createTextNode(character.textContent ?? ''));
      });
      headlineTargets.forEach(element => {
        element.removeAttribute('data-characters-prepared');
        element.removeAttribute('data-typing');
        element.removeAttribute('data-typed');
      });
    };
  }, []);

  return rootRef;
}
