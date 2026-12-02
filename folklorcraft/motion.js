(() => {
  'use strict';

  const gsap = window.gsap;
  if (!gsap) return;

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', context => {
    gsap.timeline({ defaults: { duration: 0.65, ease: 'power2.out', clearProps: 'opacity,transform' } })
      .from('.hero-copy h1, .intro, .hero-actions', { opacity: 0.65, y: 16, stagger: 0.08 })
      .from('.hero-photo', { opacity: 0.65, y: 20 }, 0.12);

    if (!('IntersectionObserver' in window)) return;

    context.add('reveal', section => {
      const items = section.matches('.benefits-grid') ? section.children : section;
      gsap.from(items, {
        opacity: 0.55,
        y: 20,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    });

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        context.reveal(entry.target);
      }
    }, { threshold: 0.12 });

    document.querySelectorAll('.product, .benefits-grid').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  });
})();

(() => {
  const gsap = window.gsap;
  if (!gsap) return;

  gsap.matchMedia().add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const listeners = new AbortController();
    const buttons = document.querySelectorAll('button:has(.hover-fill)');

    for (const button of buttons) {
      const fill = button.querySelector('.hover-fill');
      const label = button.querySelector('.button-label');
      gsap.set(fill, { xPercent: -50, yPercent: -50, scale: 0 });
      const move = {
        x: gsap.quickTo(fill, 'x', { duration: 0.4, ease: 'power2.out' }),
        y: gsap.quickTo(fill, 'y', { duration: 0.4, ease: 'power2.out' }),
      };
      button.classList.add('hover-ready');

      function locate(event, leaving = false) {
        const { left, top, width, height } = button.getBoundingClientRect();
        const edge = (value, length) => {
          const point = gsap.utils.clamp(0, length, value);
          if (!leaving) return point;
          if (point < length * 0.1) return point - length * 0.2;
          if (point > length * 0.9) return point + length * 0.2;
          return point;
        };
        return [edge(event.clientX - left, width), edge(event.clientY - top, height)];
      }

      const options = { signal: listeners.signal };
      button.addEventListener('pointerenter', event => {
        if (button.disabled || event.pointerType === 'touch') return;
        const [x, y] = locate(event);
        move.x.tween.pause();
        move.y.tween.pause();
        gsap.set(fill, { x, y });
        gsap.to(fill, { scale: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(label, { color: '#fff', duration: 0.2, overwrite: 'auto' });
      }, options);
      button.addEventListener('pointermove', event => {
        if (button.disabled || event.pointerType === 'touch') return;
        const [x, y] = locate(event);
        move.x(x);
        move.y(y);
      }, options);
      button.addEventListener('pointerleave', event => {
        const [x, y] = locate(event, true);
        move.x(x);
        move.y(y);
        gsap.to(fill, { scale: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(label, { color: getComputedStyle(button).color, duration: 0.25, clearProps: 'color', overwrite: 'auto' });
      }, options);
    }

    return () => {
      listeners.abort();
      for (const button of buttons) {
        button.classList.remove('hover-ready');
        const targets = button.querySelectorAll('.hover-fill, .button-label');
        gsap.killTweensOf(targets);
        gsap.set(targets, { clearProps: 'transform,color' });
      }
    };
  });
})();
