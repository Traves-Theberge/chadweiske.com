import { studioAudio } from './audioEngine';

let observer: IntersectionObserver | null = null;

export function teardownMotion(): void {
  observer?.disconnect();
  observer = null;
}

/**
 * Lightweight, zero-lag motion controller.
 * - Uses native browser scrolling (zero inertial scroll lag or scroll hijacking).
 * - Uses native IntersectionObserver for crisp, fast reveals (< 350ms).
 * - Handles same-page hash clicks cleanly so every link lands on its exact target.
 */
export function initMotion(): void {
  if (typeof window === 'undefined') return;
  teardownMotion();

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // Fast, crisp reveal on scroll without hiding above-the-fold content
  const revealNodes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-reveal]'),
  );

  if (!prefersReduced && 'IntersectionObserver' in window && revealNodes.length > 0) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.04 },
    );

    for (const el of revealNodes) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-item');
        observer.observe(el);
      }
    }
  }

  // Ensure same-page "/#hash" links scroll immediately without full reload
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const url = new URL(link.href, window.location.origin);
      const samePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/+$/, '') ===
          window.location.pathname.replace(/\/+$/, '');
      if (!samePage || !url.hash) return;

      const target = document.querySelector(url.hash);
      if (!target) return;
      e.preventDefault();

      if (target instanceof HTMLDetailsElement) {
        target.open = true;
      }

      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
      history.replaceState(null, '', url.hash);

      if (studioAudio.isRunning()) {
        studioAudio.playClick(600);
      }
    });
  });
}
