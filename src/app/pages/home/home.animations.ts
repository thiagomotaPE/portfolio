export function startHomeAnimations(host: HTMLElement): (() => void) | undefined {
  const hero = host.querySelector<HTMLElement>('#home')!;
  const letters = Array.from(hero.querySelectorAll<HTMLElement>('h1 span'));
  const start = Math.max(8, letters[0].offsetLeft - 70);
  const offsets = letters.map(letter => start - letter.offsetLeft);
  letters.forEach((letter, index) => letter.style.setProperty('--letter-from', offsets[index] + 'px'));
  hero.setAttribute('data-hero-ready', '');

  // Let the remaining icons finish while the introduction fades in.
  const entrance = hero.getAnimations({ subtree: true })
    .filter(animation => animation instanceof CSSAnimation &&
      ['hero-letter', 'hero-avatar-rise'].includes(animation.animationName));
  Promise.allSettled(entrance.map(animation => animation.finished))
    .then(() => hero.setAttribute('data-hero-complete', ''));

  if (!('IntersectionObserver' in window)) return;

  const motion = getComputedStyle(hero);
  let nextCardStart = 0;
  const observer = new IntersectionObserver((entries, observer) => {
    const now = performance.now();
    const duration = parseFloat(motion.getPropertyValue('--motion-entry'));
    const easing = motion.getPropertyValue('--motion-ease').trim();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const section = entry.target;
      const destination = section.closest('section') ?? section;
      if (!duration || destination.matches(':target, :focus-within') || destination.querySelector(':target')) continue;

      if (section.matches('#skills .groups > div')) {
        // Smooth scrolling can bring successive rows into view in separate callbacks.
        nextCardStart = Math.max(now, nextCardStart);
        section.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration, delay: nextCardStart - now, easing, fill: 'backwards'
        });
        nextCardStart += 90;
        continue;
      }

      // Translating the footer temporarily extends the page past its scroll limit.
      const transform = section.matches('app-footer') ? 'none' : 'translateY(16px)';
      const entryAnimation = section.animate([
        { opacity: .3, transform },
        { opacity: 1, transform: 'none' }
      ], { duration, easing });
      const cancel = () => entryAnimation.cancel();
      section.addEventListener('focusin', cancel, { once: true });
      entryAnimation.onfinish = () => section.removeEventListener('focusin', cancel);
    }
  });
  host.querySelectorAll(':scope > main > section:not(#home, #about, #skills), #skills .groups > div, :scope > app-footer').forEach(section => {
    observer.observe(section);
  });
  return () => observer.disconnect();
}
