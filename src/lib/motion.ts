import { studioAudio } from './audioEngine';

let observer: IntersectionObserver | null = null;

export function teardownMotion(): void {
  observer?.disconnect();
  observer = null;
}

function scrollToHashTarget(hash: string, smooth: boolean): boolean {
  if (!hash || hash === '#') return false;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;

  // If targeting a specific expandable service row, open it and close siblings BEFORE calculating scroll offset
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

  // Exact offset accounting for floating header (top-4 + h-14 = 72px + 20px breathing room)
  const HEADER_OFFSET = 92;
  const top = Math.max(
    0,
    Math.round(target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET),
  );

  window.scrollTo({
    top,
    behavior: smooth ? 'smooth' : 'auto',
  });
  return true;
}

export function initMotion(): void {
  if (typeof window === 'undefined') return;
  teardownMotion();

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  // Lightweight IntersectionObserver reveals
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

  // Handle initial hash if page loaded with #service-... or #brief
  if (window.location.hash) {
    requestAnimationFrame(() => {
      scrollToHashTarget(window.location.hash, false);
    });
  }

  // Deterministic click handler for all same-page hash anchors (e.g. #services, /#brief, #service-live-audio-engineering)
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const url = new URL(link.href, window.location.origin);
      const samePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/+$/, '') ===
          window.location.pathname.replace(/\/+$/, '');
      if (!samePage || !url.hash) return;

      const handled = scrollToHashTarget(url.hash, !prefersReduced);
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
