// Why: jedna instancja Lenis na całą sesję, bo skrypty modułowe uruchamiają się raz.
// Przy ograniczonym ruchu zostaje natywne przewijanie.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  const lenis = new Lenis({ autoRaf: true });

  // ClientRouter swaps root attributes with the incoming document. Restore Lenis
  // before the new page paints, then measure its new content after navigation.
  document.addEventListener('astro:after-swap', () => {
    document.documentElement.classList.add('lenis');
  });
  document.addEventListener('astro:page-load', () => lenis.resize());

  // Otwarte menu mobilne blokuje przewijanie strony pod spodem.
  document.addEventListener('drawer:toggle', (event) => {
    if ((event as CustomEvent<boolean>).detail) lenis.stop();
    else lenis.start();
  });
}

export {};
