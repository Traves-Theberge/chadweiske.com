import { studioAudio } from './audioEngine';

let observer: IntersectionObserver | null = null;

export function teardownMotion(): void {
  observer?.disconnect();
  observer = null;
}

export function jumpToTarget(hash: string): boolean {
  if (!hash || hash === '#') return false;
  if (hash === '#top') {
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event('scroll'));
    return true;
  }

  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;

  // If targeting an expandable service row, open it and collapse siblings first
  if (target instanceof HTMLDetailsElement) {
    const parent = target.parentElement;
    if (parent) {
      parent.querySelectorAll<HTMLDetailsElement>('details').forEach((d) => {
        d.open = d === target;
      });
    } else {
      target.open = true;
    }
  }

  // Exact pixel landing directly below the floating header (instant, zero crawl lag)
  const HEADER_OFFSET = 92;
  const top = Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET),
  );

  window.scrollTo(0, top);
  window.dispatchEvent(new Event('scroll'));
  return true;
}

export function initMotion(): void {
  if (typeof window === 'undefined') return;
  teardownMotion();

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // Crisp fast reveals for below-the-fold elements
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
      { rootMargin: '0px 0px -4% 0px', threshold: 0.02 },
    );

    for (const el of revealNodes) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('reveal-item');
        observer.observe(el);
      }
    }
  }

  // Handle initial hash if arriving from another page (e.g. /studio -> /#brief or /audio-tech#synclavier)
  if (window.location.hash) {
    requestAnimationFrame(() => {
      jumpToTarget(window.location.hash);
    });
  }

  // Instant, deterministic navigation for all same-page hash links
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const url = new URL(link.href, window.location.origin);
      const samePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/+$/, '') ===
          window.location.pathname.replace(/\/+$/, '');
      if (!samePage || !url.hash) return;

      const handled = jumpToTarget(url.hash);
      if (handled) {
        e.preventDefault();
        history.replaceState(null, '', url.hash);
        if (studioAudio.isRunning()) {
          studioAudio.playClick(600);
        }
      }
    });
  });
}
