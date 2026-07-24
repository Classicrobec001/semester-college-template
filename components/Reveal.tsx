'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Element to render. Defaults to div. */
  as?: ElementType;
  /** Stagger delay in seconds. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Additive scroll-reveal. The element renders visible (SSR / no-JS / reduced-motion);
 * only when JS is present does globals.css hide it, and this observer reveals it as it
 * enters the viewport. A timeout failsafe guarantees it never stays hidden.
 */
export function Reveal({ children, as, delay = 0, className = '', style, ...rest }: RevealProps) {
  const Tag = (as ?? 'div') as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    io.observe(el);
    // Failsafe: never leave content hidden.
    const t = window.setTimeout(() => setShown(true), 2500);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' is-in' : ''}${className ? ' ' + className : ''}`}
      style={delay ? ({ ...style, ['--d' as string]: `${delay}s` } as CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
