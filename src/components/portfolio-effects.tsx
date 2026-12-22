import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

const scrambleSymbols = '░▒▓<>/01#*';

export function TextScramble(text: string, reveal = 0.35) {
  const revealCount = Math.floor(text.length * reveal);
  return [...text].map((character, index) => {
    if (character === ' ' || index < revealCount) return character;
    return scrambleSymbols[Math.floor(Math.random() * scrambleSymbols.length)] ?? character;
  }).join('');
}

export function GlitchText({ text, children, className = '', scramble = true }: {
  text: string;
  children?: ReactNode;
  className?: string;
  scramble?: boolean;
}) {
  return <span className={`glitch-text ${className}`.trim()} data-text={text} data-glitch data-scramble={scramble ? 'true' : 'false'} role="text" aria-label={text}>
    <span className="glitch-visual" aria-hidden="true">{children ?? text}</span>
  </span>;
}

export function TypewriterText({ text, className = '' }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef(0);
  const [visible, setVisible] = useState(false);
  const [complete, setComplete] = useState(false);
  const [current, setCurrent] = useState(text);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const node = containerRef.current;
    let observer: IntersectionObserver | undefined;
    const finish = () => {
      progressRef.current = text.length;
      setCurrent(text);
      setComplete(true);
    };
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) finish();
    };
    motion.addEventListener('change', onMotionChange);
    if (motion.matches) finish();
    else {
      progressRef.current = 0;
      setComplete(false);
      setCurrent('');
      if (node) {
        observer = new IntersectionObserver(entries => {
          const entry = entries[0];
          setVisible(Boolean(entry?.isIntersecting));
        }, { rootMargin: '120px' });
        observer.observe(node);
      } else setVisible(true);
    }
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', onMotionChange);
    };
  }, [text]);

  useEffect(() => {
    if (!visible || complete) return;
    let timer = 0;
    const typeNext = () => {
      const next = Math.min(text.length, progressRef.current + 1);
      progressRef.current = next;
      setCurrent(text.slice(0, next));
      if (next >= text.length) setComplete(true);
      else timer = window.setTimeout(typeNext, 27 + Math.random() * 20);
    };
    if (!text.length) setComplete(true);
    else timer = window.setTimeout(typeNext, 60);
    return () => window.clearTimeout(timer);
  }, [visible, complete, text]);

  return <span ref={containerRef} className={`typewriter-text glitch-text ${className}`.trim()} data-text={text} data-glitch data-scramble="false" role="text" aria-label={text} aria-busy={!complete} data-complete={complete}>
    <span className="typewriter-reserve" aria-hidden="true">{text}</span>
    <span className="typewriter-current" aria-hidden="true">{current}</span>
  </span>;
}

const taglinePhrases = [
  'DETECT. PREVENT. PROTECT.',
  'BUILDING PRACTICAL SECURITY TOOLS.',
  'LEARNING BY SHIPPING, TESTING, DOCUMENTING.',
];

export function RotatingTypewriter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [current, setCurrent] = useState(taglinePhrases[0] ?? 'DETECT. PREVENT. PROTECT.');
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPlaying(!motion.matches);
    if (motion.matches) setCurrent(taglinePhrases[0] ?? 'DETECT. PREVENT. PROTECT.');
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setPhraseIndex(0);
        setCurrent(taglinePhrases[0] ?? 'DETECT. PREVENT. PROTECT.');
        setPlaying(false);
      }
    };
    motion.addEventListener('change', onMotionChange);
    return () => motion.removeEventListener('change', onMotionChange);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(entries => setVisible(Boolean(entries[0]?.isIntersecting)), { rootMargin: '100px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const phrase = taglinePhrases[phraseIndex] ?? taglinePhrases[0] ?? '';
    let cursor = 0;
    let timer = 0;
    let cancelled = false;
    let mistakeUsed = false;
    setCurrent('');

    const finishCycle = () => {
      timer = window.setTimeout(() => {
        if (cancelled) return;
        if (cursor > 0) {
          cursor -= 1;
          setCurrent(phrase.slice(0, cursor));
          timer = window.setTimeout(finishCycle, 14 + Math.random() * 10);
        } else setPhraseIndex(index => (index + 1) % taglinePhrases.length);
      }, cursor === phrase.length ? 1750 : 14 + Math.random() * 10);
    };
    const typeNext = () => {
      if (cancelled) return;
      if (cursor >= phrase.length) {
        finishCycle();
        return;
      }
      cursor += 1;
      const typoAt = Math.floor(phrase.length * 0.62);
      if (!mistakeUsed && phraseIndex === 1 && cursor === typoAt && cursor < phrase.length) {
        mistakeUsed = true;
        setCurrent(`${phrase.slice(0, cursor)}×`);
        timer = window.setTimeout(() => {
          if (cancelled) return;
          setCurrent(phrase.slice(0, cursor));
          timer = window.setTimeout(typeNext, 36 + Math.random() * 24);
        }, 105);
        return;
      }
      setCurrent(phrase.slice(0, cursor));
      timer = window.setTimeout(typeNext, 35 + Math.random() * 27);
    };

    timer = window.setTimeout(typeNext, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [playing, visible, phraseIndex]);

  const phrase = taglinePhrases[phraseIndex] ?? taglinePhrases[0] ?? '';
  return <div ref={containerRef} className="tagline-controls">
    <p className="brand-tagline" aria-live="off"><span className="sr-only">Detect. Prevent. Protect.</span><span className="tagline-visual" aria-hidden="true">{playing && visible ? current : phrase}<span className="cursor" /></span></p>
    <Button variant="ghost" size="sm" className="motion-toggle" onClick={() => setPlaying(value => !value)} aria-label={playing ? 'Pause tagline animation' : 'Resume tagline animation'}>{playing ? 'PAUSE' : 'PLAY'}</Button>
  </div>;
}

export function ScanlineOverlay() {
  return <div className="scanline-overlay" aria-hidden="true" />;
}

export function DigitalNoise() {
  return <div className="digital-noise" aria-hidden="true"><span className="digital-noise-grain" /><span className="digital-noise-band" /><span className="digital-noise-flicker" /></div>;
}

const bootLines = [
  '[ SYSTEM INITIALIZATION ]',
  '[ LOADING ASCENT U3 KERNEL ]',
  '[ INITIALIZING SECURITY MODULES ]',
  '[ CONNECTING PROJECT DATABASE ]',
  '[ LOADING DEVELOPMENT ENVIRONMENT ]',
  '[ SYSTEM STATUS: ONLINE ]',
];

export function TerminalBoot() {
  return <div className="terminal-boot" aria-label="Simulated terminal startup sequence">
    {bootLines.map((line, index) => <p className={`terminal-boot-line ${index === bootLines.length - 1 ? 'terminal-boot-success' : ''}`} key={line} style={{ animationDelay: `${index * 430}ms` }}>{line}</p>)}
  </div>;
}

export function GlitchTransition({ children }: { children: ReactNode }) {
  return <div className="glitch-transition">{children}</div>;
}