/* =========================================================
   MONTE OLIMPO ⚡ — Módulo Experimental de Sprites Ambientais
   - Domínio de Zeus: Poeira divina e lâminas de ouro em rotação 3D suave
   - Domínio de Hades: Almas errantes com véu/cauda ondulante
   Para desativar e voltar às fagulhas originais, basta remover ou
   comentar <script defer src="js/ambient-sprites.js"></script> no index.html.
   ========================================================= */

(() => {
  window.Olimpo = window.Olimpo || {};
  window.Olimpo.AMBIENT_SPRITES_ACTIVE = true;

  function currentDomain() {
    return document.documentElement.getAttribute('data-domain') === 'hades' ? 'hades' : 'zeus';
  }

  /* ---------------------------------------------------------
     SPRITE DE LÂMINA / POEIRA DE OURO EM ROTAÇÃO 3D SUAVE (ZEUS)
     Flocos delicados de folha de ouro que sobem devagar girando
     no próprio eixo com reflexo quente e sereno, sem poluir a tela.
     --------------------------------------------------------- */
  function createGoldLeaf(width, height, randomY = false) {
    const isDustMote = Math.random() < 0.36; // 36% grãos finos de luz, 64% lâminas de ouro 3D
    const size = isDustMote ? 1.0 + Math.random() * 1.1 : 2.4 + Math.random() * 2.1;

    return {
      kind: 'zeus',
      isDustMote,
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 18,
      vx: 0,
      vy: 0,
      speedY: 0.2 + Math.random() * 0.34,
      driftAmp: 0.16 + Math.random() * 0.24,
      driftFreq: 0.012 + Math.random() * 0.014,
      driftPhase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.01,
      tumblePhase: Math.random() * Math.PI * 2,
      tumbleSpeed: 0.018 + Math.random() * 0.022,
      size,
      baseAlpha: isDustMote ? 0.22 + Math.random() * 0.22 : 0.26 + Math.random() * 0.24,
    };
  }

  function updateAndDrawGoldLeaf(ctx, leaf, width, height, pointer) {
    leaf.driftPhase += leaf.driftFreq;
    leaf.tumblePhase += leaf.tumbleSpeed;
    leaf.angle += leaf.spin;

    const breezeX = Math.sin(leaf.driftPhase) * leaf.driftAmp;

    // Sopro sutil quando o mouse passa perto (desktop)
    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const dx = leaf.x - pointer.x;
      const dy = leaf.y - pointer.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > 25 && distSq < 22500) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / 150) * 0.07;
        leaf.vx += (dx / dist) * force;
        leaf.vy += (dy / dist) * force;
      }
    }

    leaf.vx *= 0.95;
    leaf.vy *= 0.95;

    leaf.x += breezeX + leaf.vx;
    leaf.y -= leaf.speedY - leaf.vy;

    if (leaf.y < -24 || leaf.x < -28 || leaf.x > width + 28) {
      Object.assign(leaf, createGoldLeaf(width, height, false));
      return;
    }

    // Fade suave perto das bordas superior e inferior
    const edgeFade =
      leaf.y < 80
        ? Math.max(0, leaf.y / 80)
        : leaf.y > height - 70
          ? Math.max(0, (height - leaf.y) / 70)
          : 1;

    if (leaf.isDustMote) {
      const shimmer = 0.85 + 0.15 * Math.sin(leaf.tumblePhase);
      const alpha = leaf.baseAlpha * shimmer * edgeFade;
      if (alpha <= 0.02) return;

      ctx.beginPath();
      ctx.arc(leaf.x, leaf.y, leaf.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 224, 140, ${alpha})`;
      ctx.fill();
      return;
    }

    // Projeção 3D suave da lâmina girando na luz
    const cosTumble = Math.cos(leaf.tumblePhase);
    const tiltScale = 0.22 + 0.78 * Math.abs(cosTumble);
    // Reflexo especular suave quando a face da lâmina alinha com a luz
    const glint = Math.pow(Math.abs(cosTumble), 4);
    const alpha = Math.min(0.68, (leaf.baseAlpha + glint * 0.16) * edgeFade);
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.angle);

    // Halo dourado discreto ao redor da lâmina
    const glowRadius = leaf.size * 2.6;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, glowRadius);
    halo.addColorStop(0, `rgba(245, 184, 46, ${alpha * 0.34})`);
    halo.addColorStop(1, 'transparent');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    // Silhueta orgânica de pétala/losango de ouro afinando conforme gira em 3D
    ctx.scale(1, tiltScale);
    const w = leaf.size * 1.35;
    const h = leaf.size * 0.82;

    ctx.beginPath();
    ctx.moveTo(-w, 0);
    ctx.quadraticCurveTo(0, -h, w, 0);
    ctx.quadraticCurveTo(0, h, -w, 0);
    ctx.closePath();

    const r = Math.round(245 + glint * 10);
    const g = Math.round(188 + glint * 54);
    const b = Math.round(58 + glint * 145);
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    ctx.fill();

    ctx.restore();
  }

  /* ---------------------------------------------------------
     SPRITE PROCEDURAL DE ALMA ERRANTE (HADES)
     Núcleo espectral pulsante + cauda ectoplásmica ondulante
     em múltiplos segmentos + micro-orbe orbitando.
     --------------------------------------------------------- */
  function createSoul(width, height, randomY = false) {
    const headRadius = 2.2 + Math.random() * 1.9;
    const tailLength = 14 + Math.random() * 10;
    const trail = [];
    const startX = Math.random() * width;
    const startY = randomY ? Math.random() * height : height + 24;
    const segments = 7;

    for (let i = 0; i < segments; i++) {
      trail.push({ x: startX, y: startY + i * (tailLength / segments) });
    }

    return {
      kind: 'hades',
      x: startX,
      y: startY,
      vx: 0,
      vy: 0,
      speedY: 0.32 + Math.random() * 0.42,
      swayAmp: 0.28 + Math.random() * 0.36,
      swayFreq: 0.022 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      wispPhase: Math.random() * Math.PI * 2,
      headRadius,
      tailStep: tailLength / segments,
      trail,
      baseAlpha: 0.24 + Math.random() * 0.26,
      hueShift: Math.random() > 0.5,
    };
  }

  function updateAndDrawSoul(ctx, soul, width, height, pointer) {
    soul.phase += soul.swayFreq;
    soul.wispPhase += 0.09;

    const swayX = Math.sin(soul.phase) * soul.swayAmp;

    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const dx = soul.x - pointer.x;
      const dy = soul.y - pointer.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > 25 && distSq < 25600) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / 160) * 0.09;
        soul.vx += (dx / dist) * force;
        soul.vy += (dy / dist) * force;
      }
    }

    soul.vx *= 0.94;
    soul.vy *= 0.94;

    soul.x += swayX + soul.vx;
    soul.y -= soul.speedY - soul.vy;

    if (soul.y < -36 || soul.x < -36 || soul.x > width + 36) {
      Object.assign(soul, createSoul(width, height, false));
      return;
    }

    soul.trail[0].x = soul.x;
    soul.trail[0].y = soul.y;
    for (let i = 1; i < soul.trail.length; i++) {
      const prev = soul.trail[i - 1];
      const curr = soul.trail[i];
      const wave = Math.sin(soul.wispPhase - i * 0.75) * (0.55 + i * 0.12);
      curr.x += (prev.x + wave - curr.x) * 0.34;
      curr.y += (prev.y + soul.tailStep - curr.y) * 0.34;
    }

    const pulse = 0.84 + 0.16 * Math.sin(soul.wispPhase * 0.8);
    const alpha = soul.baseAlpha * pulse;
    const outerRgb = soul.hueShift ? '155, 109, 255' : '130, 150, 255';
    const coreRgb = soul.hueShift ? '236, 224, 255' : '215, 240, 255';

    ctx.save();
    ctx.lineCap = 'round';

    for (let i = 0; i < soul.trail.length - 1; i++) {
      const p0 = soul.trail[i];
      const p1 = soul.trail[i + 1];
      const ratio = 1 - i / soul.trail.length;
      ctx.strokeStyle = `rgba(${outerRgb}, ${alpha * ratio * 0.62})`;
      ctx.lineWidth = Math.max(0.6, soul.headRadius * 1.65 * ratio);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    const glowRadius = soul.headRadius * 3.4;
    const grad = ctx.createRadialGradient(soul.x, soul.y, 0, soul.x, soul.y, glowRadius);
    grad.addColorStop(0, `rgba(${coreRgb}, ${Math.min(0.82, alpha * 1.45)})`);
    grad.addColorStop(0.38, `rgba(${outerRgb}, ${alpha * 0.65})`);
    grad.addColorStop(1, 'transparent');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(soul.x, soul.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(${coreRgb}, ${Math.min(0.9, alpha * 1.6)})`;
    ctx.beginPath();
    ctx.arc(soul.x, soul.y, soul.headRadius * 0.72, 0, Math.PI * 2);
    ctx.fill();

    const orbitX = soul.x + Math.cos(soul.wispPhase * 1.1) * (soul.headRadius * 1.9);
    const orbitY = soul.y + Math.sin(soul.wispPhase * 1.1) * (soul.headRadius * 1.2) + 2;
    ctx.fillStyle = `rgba(${coreRgb}, ${alpha * 0.7})`;
    ctx.beginPath();
    ctx.arc(orbitX, orbitY, 0.85, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /* ---------------------------------------------------------
     INICIALIZADOR PRINCIPAL DO CANVAS AMBIENTAL
     --------------------------------------------------------- */
  function initAmbientSprites() {
    const canvas = document.getElementById('olympus-canvas');
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const pointer = { x: null, y: null, active: false };

    let activeMode = currentDomain();
    let entities = [];

    function desiredCount(mode) {
      if (window.innerWidth < 768) {
        return mode === 'hades' ? 10 : 14;
      }
      return mode === 'hades' ? 18 : 24;
    }

    function populateEntities(mode) {
      const count = desiredCount(mode);
      entities = [];
      for (let i = 0; i < count; i++) {
        entities.push(
          mode === 'hades' ? createSoul(width, height, true) : createGoldLeaf(width, height, true)
        );
      }
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    populateEntities(activeMode);

    window.addEventListener(
      'resize',
      () => {
        const prevIsMobile = width < 768;
        resize();
        const nowIsMobile = width < 768;
        if (prevIsMobile !== nowIsMobile) {
          populateEntities(activeMode);
        }
      },
      { passive: true }
    );

    window.addEventListener('olimpo:domainchange', (event) => {
      const nextMode = event.detail && event.detail.domain === 'hades' ? 'hades' : 'zeus';
      if (nextMode !== activeMode) {
        activeMode = nextMode;
        populateEntities(activeMode);
      }
    });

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

      const domMode = currentDomain();
      if (domMode !== activeMode) {
        activeMode = domMode;
        populateEntities(activeMode);
      }

      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const rgb = activeMode === 'hades' ? '155, 109, 255' : '245, 184, 46';
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 130);
        aura.addColorStop(0, `rgba(${rgb}, 0.09)`);
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(pointer.x - 130, pointer.y - 130, 260, 260);
      }

      for (let i = 0; i < entities.length; i++) {
        const item = entities[i];
        if (item.kind === 'hades') {
          updateAndDrawSoul(ctx, item, width, height, pointer);
        } else {
          updateAndDrawGoldLeaf(ctx, item, width, height, pointer);
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  window.Olimpo.initAmbientSprites = initAmbientSprites;
})();
