/* =========================================================
   MONTE OLIMPO ⚡ — Partículas Atmosféricas & Scroll Reveal
   ========================================================= */

(() => {
  window.Olimpo = window.Olimpo || {};

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initEmbersCanvas() {
    const canvas = document.getElementById('olympus-canvas');
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const emberCount = window.innerWidth < 768 ? 28 : 54;
    const embers = [];
    const pointer = { x: null, y: null, active: false };

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function createEmber(randomY = false) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 12,
        radius: 0.8 + Math.random() * 2.1,
        speedY: 0.25 + Math.random() * 0.65,
        drift: (Math.random() - 0.5) * 0.35,
        vx: 0,
        vy: 0,
        alpha: 0.22 + Math.random() * 0.55,
      };
    }

    resize();
    for (let i = 0; i < emberCount; i++) {
      embers.push(createEmber(true));
    }

    window.addEventListener('resize', resize, { passive: true });
    if (hasFinePointer) {
      window.addEventListener(
        'mousemove',
        (event) => {
          pointer.x = event.clientX;
          pointer.y = event.clientY;
          pointer.active = true;
        },
        { passive: true }
      );
      window.addEventListener('mouseleave', () => {
        pointer.active = false;
      });
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      const isHades = document.documentElement.getAttribute('data-domain') === 'hades';
      const rgb = isHades ? '155, 109, 255' : '245, 184, 46';

      // Aura sutil acompanhando o cursor
      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        aura.addColorStop(0, `rgba(${rgb}, 0.14)`);
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(pointer.x - 150, pointer.y - 150, 300, 300);
      }

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];

        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = pointer.x - e.x;
          const dy = pointer.y - e.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 25 && distSq < 28000) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 167) * 0.14;
            e.vx += (dx / dist) * force;
            e.vy += (dy / dist) * force;
          }
        }

        e.vx *= 0.94;
        e.vy *= 0.94;
        e.y -= e.speedY - e.vy;
        e.x += e.drift + e.vx;

        if (e.y < -12 || e.x < -20 || e.x > width + 20) {
          embers[i] = createEmber(false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${e.alpha})`;
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function triggerLightningFlash(tone = '') {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let overlay = document.getElementById('lightning-flash');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'lightning-flash';
      overlay.className = 'lightning-flash';
      overlay.setAttribute('aria-hidden', 'true');
      document.body.appendChild(overlay);
    }

    if (tone) {
      overlay.setAttribute('data-flash-tone', tone);
    } else {
      overlay.removeAttribute('data-flash-tone');
    }

    overlay.classList.remove('is-striking');
    // Força reflow para reiniciar a animação em cliques consecutivos
    void overlay.offsetWidth;
    overlay.classList.add('is-striking');
  }

  window.Olimpo.triggerLightningFlash = triggerLightningFlash;

  window.Olimpo.initEffects = function initEffects() {
    initScrollReveal();
    if (window.Olimpo.AMBIENT_SPRITES_ACTIVE && typeof window.Olimpo.initAmbientSprites === 'function') {
      window.Olimpo.initAmbientSprites();
    } else {
      initEmbersCanvas();
    }
  };
})();
