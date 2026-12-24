// Gemeinsames Verhalten der Portfolio-Seite (TypeScript-Quelle).
// Daraus wird js/main.js erzeugt: im Ordner "portfolio" einfach  tsc  ausführen.

// Alle Links, die einen orangen Rahmen bekommen können (Menü oben + Overview)
const links: HTMLAnchorElement[] = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('#nav a, #pills a')
);

// Ziel eines Links als "#abschnitt"
const target = (a: HTMLAnchorElement): string => {
  const href = a.getAttribute('href') ?? '';
  return href.includes('#') ? '#' + href.split('#')[1] : href;
};

// Aktive Option: oranger Rahmen rund um den Text
const setOn = (key: string): void => {
  links.forEach(a => a.classList.toggle('on', target(a) === key));
};

// Höhe der Menüleiste messen, damit jede Seite genau darunter beginnt
const header = document.querySelector<HTMLElement>('header');
if (header) {
  const fit = (): void => {
    document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px');
  };
  fit();
  const headerObserver = new ResizeObserver(fit);
  headerObserver.observe(header);
}

// Beim Klick und beim Ändern der Adresse (#...) die aktive Option setzen
setOn(location.hash || '#start');
window.addEventListener('hashchange', () => setOn(location.hash || '#start'));
document.addEventListener('click', (e: MouseEvent) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a');
  if (a && (a.getAttribute('href') ?? '').includes('#')) setOn(target(a));
});

// Beim Scrollen springt der orange Rahmen auf die Seite, die gerade zu sehen ist
const sectionObserver = new IntersectionObserver(
  (entries: IntersectionObserverEntry[]) => {
    entries.forEach(en => {
      if (en.isIntersecting) setOn('#' + (en.target as HTMLElement).id);
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);
document.querySelectorAll<HTMLElement>('main section[id]').forEach(s => sectionObserver.observe(s));

// Contact Me: Klick auf den großen Button klappt E-Mail und LinkedIn auf und wieder zu
const contactBtn = document.querySelector<HTMLButtonElement>('#cbtn');
const contactOpts = document.querySelector<HTMLElement>('#copts');
if (contactBtn && contactOpts) {
  contactBtn.addEventListener('click', () => {
    const open = contactBtn.getAttribute('aria-expanded') !== 'true';
    contactBtn.setAttribute('aria-expanded', String(open));
    contactOpts.hidden = !open;
  });
}

// Intro: Logo groß in der Mitte zeigen, dann nach oben links ins Menü fliegen lassen
const intro = document.querySelector<HTMLElement>('#intro');
const introLogo = document.querySelector<HTMLImageElement>('#ilogo');
const headerLogo = document.querySelector<HTMLImageElement>('#hlogo');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const endIntro = (): void => {
  intro?.classList.add('done');
  document.documentElement.classList.remove('intro-on');
};

if (intro && introLogo && headerLogo && !reduceMotion) {
  document.documentElement.classList.add('intro-on');
  const fly = (): void => {
    introLogo.style.animation = 'none';               // Pop-Animation beenden, damit richtig gemessen wird
    const from = introLogo.getBoundingClientRect();
    const to = headerLogo.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const scale = to.width / from.width;
    const move = introLogo.animate(
      [{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx}px,${dy}px) scale(${scale})` }],
      { duration: 550, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' }
    );
    document.querySelector<HTMLElement>('#ibg')?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 550, easing: 'ease-in', fill: 'forwards'
    });
    move.finished.then(endIntro, endIntro);
  };
  // kurz in der Mitte stehen lassen, dann losfliegen
  window.setTimeout(fly, 900);
} else {
  endIntro();
}
