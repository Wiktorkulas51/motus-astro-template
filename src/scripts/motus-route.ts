// Why: trasa zaczyna się przy pierwszym i kończy przy ostatnim nagłówku z data-route-stop, więc jej
// długość zawsze wynika z treści strony. Przystanek z wartością "own" ma własny znacznik (np. numer etapu
// wizyty) i tylko wyznacza, kiedy trasa go minęła.

type Stop = { el: HTMLElement; y: number; marker?: HTMLElement };
let route: HTMLElement | null = null;
let stops: Stop[] = [];
let routeStart = 0;
let routeLength = 0;
let frame = 0;

// Środek pierwszej linii nagłówka, żeby przystanek stał na wysokości tekstu, a nie górnej krawędzi bloku.
const anchorY = (el: HTMLElement, base: number) => {
  const r = el.getBoundingClientRect();
  if (el.dataset.routeStop === 'own') return r.top + r.height / 2 + window.scrollY - base;
  const line = parseFloat(getComputedStyle(el).lineHeight) || r.height;
  return r.top + Math.min(line, r.height) / 2 + window.scrollY - base;
};

const layout = () => {
  route = document.querySelector<HTMLElement>('[data-route]');
  if (!route) return;
  const host = route.offsetParent as HTMLElement | null;
  const base = (host?.getBoundingClientRect().top ?? 0) + window.scrollY;
  route.querySelectorAll('.m-route__stop').forEach((el) => el.remove());
  const found = Array.from(document.querySelectorAll<HTMLElement>('[data-route-stop]')).filter((el) => el.getClientRects().length > 0);
  // Jeden nagłówek to jeszcze nie trasa, więc na takich stronach linia znika.
  if (found.length < 2) { route.classList.remove('is-ready'); stops = []; return; }
  const ys = found.map((el) => anchorY(el, base));
  routeStart = ys[0];
  routeLength = ys[ys.length - 1] - routeStart;
  route.style.top = `${routeStart}px`;
  route.style.height = `${routeLength}px`;
  stops = found.map((el, i) => {
    const stop: Stop = { el, y: ys[i] - routeStart };
    if (el.dataset.routeStop !== 'own') {
      stop.marker = document.createElement('span');
      stop.marker.className = 'm-route__stop';
      stop.marker.style.top = `${stop.y}px`;
      route!.append(stop.marker);
    }
    return stop;
  });
  route.classList.add('is-ready');
};

const update = () => {
  frame = 0;
  if (!route || !stops.length) return;
  const host = route.offsetParent as HTMLElement | null;
  const base = (host?.getBoundingClientRect().top ?? 0) + window.scrollY;
  // Czoło trasy idzie na 55% wysokości ekranu, tym samym progiem co aktywny etap pierwszej wizyty.
  const reached = Math.min(routeLength, Math.max(0, window.scrollY + window.innerHeight * 0.55 - base - routeStart));
  route.querySelector<HTMLElement>('[data-route-fill]')!.style.height = `${reached}px`;
  route.querySelector<HTMLElement>('[data-route-head]')!.style.transform = `translateY(${reached}px)`;
  for (const stop of stops) stop.marker?.classList.toggle('is-passed', stop.y <= reached + 1);
};

const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
const refresh = () => { layout(); update(); };

refresh();
// Zdjęcia i fonty zmieniają wysokość sekcji po pierwszym pomiarze.
window.addEventListener('load', refresh);
document.fonts?.ready.then(refresh);
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', refresh);
document.addEventListener('astro:after-swap', refresh);
new ResizeObserver(() => refresh()).observe(document.body);
