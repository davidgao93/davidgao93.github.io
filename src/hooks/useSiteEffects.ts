import {RefObject, useEffect, useState} from 'react';

/**
 * Page-wide effects, mounted once:
 * - marks <html class="js"> so reveal styles only apply when JS runs
 * - reveals [data-reveal] elements as they scroll into view
 * - feeds the pointer position to CSS (--mx / --my) for the background glow
 */
export const useSiteEffects = () => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('js');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.1},
    );
    const observeAll = () =>
      document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => observer.observe(el));
    observeAll();
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, {childList: true, subtree: true});

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${event.clientX}px`);
        root.style.setProperty('--my', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', onMove, {passive: true});

    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
};

/** True once the element has scrolled into view (never flips back). */
export const useInView = (ref: RefObject<Element>, rootMargin = '0px 0px -15% 0px') => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {rootMargin},
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, inView]);
  return inView;
};

export const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return reduced;
};

/** Spotlight cards: feed the pointer position inside the card to CSS (--cx / --cy). */
export const onSpotlightMove = (event: React.PointerEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--cx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--cy', `${event.clientY - rect.top}px`);
};

export const OPEN_PALETTE_EVENT = 'open-command-palette';
export const openCommandPalette = () => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT));
