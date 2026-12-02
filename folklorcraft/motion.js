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
