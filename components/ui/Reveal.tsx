'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Wrapper element to render. Defaults to a div. */
  as?: ElementType;
  /** Stagger delay in ms, applied to the reveal transition. */
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal. Content is fully visible by default; the hidden
 * start state only applies once this component marks the document JS-ready
 * (see `html.js-reveal [data-reveal]` in globals.css), so no-JS and headless
 * renders never ship a blank section. Respects prefers-reduced-motion via CSS.
 */
export function Reveal({ children, as, delay = 0, className = '' }: RevealProps) {
  const Tag = (as ?? 'div') as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('js-reveal');

    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
