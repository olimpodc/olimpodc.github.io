/* =========================================================
   MONTE OLIMPO ⚡ — Partículas Atmosféricas & Scroll Reveal
   ========================================================= */

(() => {
  window.Olimpo = window.Olimpo || {};

  const SOUND_KEY = 'olimpo-sound';
  let audioCtx = null;

  function isSoundEnabled() {
    try {
      return localStorage.getItem(SOUND_KEY) !== 'off';
    } catch {
      return true;
    }
  }

  function setSoundEnabled(enabled) {
    try {
      localStorage.setItem(SOUND_KEY, enabled ? 'on' : 'off');
    } catch {
      /* Ignora indisponibilidade de storage */
    }
  }

  function getAudioContext() {
    if (!isSoundEnabled()) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playThunder() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Impacto grave (sub-drop)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.75);
    oscGain.gain.setValueAtTime(0.28, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);

    // Trovão atmosférico com ruído filtrado
    const duration = 1.15;
    const sampleCount = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sampleCount, 1.8);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + duration);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.22, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter).connect(noiseGain).connect(ctx.destination);
    noise.start(now);
  }

  function playChime() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = now + idx * 0.055;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.06, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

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

  window.Olimpo.playThunder = playThunder;
  window.Olimpo.playChime = playChime;
  window.Olimpo.triggerLightningFlash = triggerLightningFlash;
  window.Olimpo.isSoundEnabled = isSoundEnabled;
  window.Olimpo.setSoundEnabled = setSoundEnabled;

  window.Olimpo.initEffects = function initEffects() {
    initScrollReveal();
    initEmbersCanvas();
  };
})();
