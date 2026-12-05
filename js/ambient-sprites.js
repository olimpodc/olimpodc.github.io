/* =========================================================
   MONTE OLIMPO ⚡ — Módulo Experimental de Sprites Ambientais
   - Domínio de Zeus: Micro-relâmpagos instáveis animados (multi-frame)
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
     GERADOR DE FRAMES DE MICRO-RELÂMPAGO (ZEUS)
     Cada centelha possui 4 frames distintos de zigue-zague + ramificação
     para criar movimento elétrico instável sem ficar estático.
     --------------------------------------------------------- */
  function buildBoltFrames(length, segments = 5) {
    const frames = [];
    const frameCount = 4;

    for (let f = 0; f < frameCount; f++) {
      const main = [{ x: -length * 0.5, y: 0 }];
      for (let s = 1; s < segments; s++) {
        const t = s / segments;
        const baseX = -length * 0.5 + length * t;
        const jitterY = (Math.random() - 0.5) * (length * 0.44);
        main.push({ x: baseX, y: jitterY });
      }
      main.push({ x: length * 0.5, y: (Math.random() - 0.5) * 3 });

      // Ramificação secundária curta em metade dos frames
      let branch = null;
      if (segments >= 4 && Math.random() < 0.78) {
        const pivotIdx = 1 + Math.floor(Math.random() * (segments - 2));
        const origin = main[pivotIdx];
        const dirY = origin.y >= 0 ? 1 : -1;
        const branchLen = length * (0.24 + Math.random() * 0.16);
        branch = [
          { x: origin.x, y: origin.y },
          {
            x: origin.x + branchLen * 0.55,
            y: origin.y + dirY * branchLen * (0.45 + Math.random() * 0.35),
          },
          {
            x: origin.x + branchLen,
            y: origin.y + dirY * branchLen * (0.75 + Math.random() * 0.4),
          },
        ];
      }

      frames.push({ main, branch });
    }

    return frames;
  }

  function createBolt(width, height, randomLife = false) {
    const length = 13 + Math.random() * 14; // Pequeno: 13px a 27px
    const maxLife = 34 + Math.floor(Math.random() * 38); // ~0.55s a 1.2s a 60fps
    return {
      kind: 'zeus',
      x: Math.random() * width,
      y: Math.random() * height,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.12 - Math.random() * 0.25,
      length,
      frames: buildBoltFrames(length, 5),
      frameIdx: 0,
      frameTick: 0,
      frameInterval: 3 + Math.floor(Math.random() * 3), // Troca o sprite a cada ~50-80ms
      life: randomLife ? Math.floor(Math.random() * maxLife) : 0,
      cooldown: randomLife ? Math.floor(Math.random() * 35) : 10 + Math.floor(Math.random() * 45),
      maxLife,
      peakAlpha: 0.32 + Math.random() * 0.36,
    };
  }

  function updateAndDrawBolt(ctx, bolt, width, height, pointer) {
    if (bolt.cooldown > 0) {
      bolt.cooldown--;
      return;
    }

    bolt.life++;
    if (bolt.life >= bolt.maxLife) {
      Object.assign(bolt, createBolt(width, height, false));
      return;
    }

    // Reação sutil ao mouse: agita levemente centelhas próximas
    let boost = 0;
    if (pointer.active && pointer.x !== null && pointer.y !== null) {
      const dx = bolt.x - pointer.x;
      const dy = bolt.y - pointer.y;
      const distSq = dx * dx + dy * dy;
      if (distSq < 25600 && distSq > 16) {
        const dist = Math.sqrt(distSq);
        boost = (1 - dist / 160) * 0.22;
        bolt.x += (dx / dist) * boost * 1.4;
        bolt.y += (dy / dist) * boost * 1.4;
      }
    }

    bolt.x += bolt.vx;
    bolt.y += bolt.vy;
    bolt.angle += bolt.spin;

    bolt.frameTick++;
    const effectiveInterval = boost > 0.08 ? 2 : bolt.frameInterval;
    if (bolt.frameTick >= effectiveInterval) {
      bolt.frameTick = 0;
      bolt.frameIdx = (bolt.frameIdx + 1) % bolt.frames.length;
    }

    // Envelope de entrada/saída com leve oscilação elétrica (flicker)
    const progress = bolt.life / bolt.maxLife;
    const envelope =
      progress < 0.18
        ? progress / 0.18
        : progress > 0.72
          ? (1 - progress) / 0.28
          : 1;
    const flicker = 0.72 + 0.28 * Math.sin(bolt.life * 1.9);
    const alpha = Math.min(0.85, (bolt.peakAlpha + boost) * envelope * flicker);
    if (alpha <= 0.02) return;

    const currentFrame = bolt.frames[bolt.frameIdx];

    ctx.save();
    ctx.translate(bolt.x, bolt.y);
    ctx.rotate(bolt.angle);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Camada 1: Brilho dourado externo suave
    ctx.strokeStyle = `rgba(245, 184, 46, ${alpha * 0.45})`;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    currentFrame.main.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    if (currentFrame.branch) {
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      currentFrame.branch.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    // Camada 2: Núcleo elétrico branco-dourado nítido
    ctx.strokeStyle = `rgba(255, 246, 205, ${Math.min(0.95, alpha * 1.15)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    currentFrame.main.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    if (currentFrame.branch) {
      ctx.strokeStyle = `rgba(255, 232, 165, ${alpha * 0.85})`;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      currentFrame.branch.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ---------------------------------------------------------
     SPRITE PROCEDURAL DE ALMA ERRANTE (HADES)
     Núcleo espectral pulsante + cauda ectoplásmica ondulante
     em múltiplos segmentos + micro-orbes orbitando.
     --------------------------------------------------------- */
  function createSoul(width, height, randomY = false) {
    const headRadius = 2.2 + Math.random() * 1.9; // Pequeno e delicado: ~4.5px a 8px de núcleo
    const tailLength = 14 + Math.random() * 10; // Cauda curta: 14px a 24px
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
      hueShift: Math.random() > 0.5, // Alterna entre violeta profundo e lilás-ciano etéreo
    };
  }

  function updateAndDrawSoul(ctx, soul, width, height, pointer) {
    soul.phase += soul.swayFreq;
    soul.wispPhase += 0.09;

    // Movimento sinuoso de espírito vagando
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

    // Atualiza a espinha da cauda ectoplásmica com ondulação própria (sprite vivo)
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

    // Desenha os segmentos afilados da cauda fantasmagórica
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

    // Halo etéreo suave ao redor da cabeça da alma
    const glowRadius = soul.headRadius * 3.4;
    const grad = ctx.createRadialGradient(soul.x, soul.y, 0, soul.x, soul.y, glowRadius);
    grad.addColorStop(0, `rgba(${coreRgb}, ${Math.min(0.82, alpha * 1.45)})`);
    grad.addColorStop(0.38, `rgba(${outerRgb}, ${alpha * 0.65})`);
    grad.addColorStop(1, 'transparent');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(soul.x, soul.y, glowRadius, 0, Math.PI * 2);
    ctx.fill();

    // Núcleo espiritual nítido + micro-partícula orbitando a alma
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

    function desiredCount() {
      return window.innerWidth < 768 ? 10 : 18;
    }

    function populateEntities(mode) {
      const count = desiredCount();
      entities = [];
      for (let i = 0; i < count; i++) {
        entities.push(
          mode === 'hades' ? createSoul(width, height, true) : createBolt(width, height, true)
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

      // Garante sincronia caso o atributo mude diretamente no DOM
      const domMode = currentDomain();
      if (domMode !== activeMode) {
        activeMode = domMode;
        populateEntities(activeMode);
      }

      // Aura sutil acompanhando o cursor no desktop
      if (pointer.active && pointer.x !== null && pointer.y !== null) {
        const rgb = activeMode === 'hades' ? '155, 109, 255' : '245, 184, 46';
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 130);
        aura.addColorStop(0, `rgba(${rgb}, 0.1)`);
        aura.addColorStop(1, 'transparent');
        ctx.fillStyle = aura;
        ctx.fillRect(pointer.x - 130, pointer.y - 130, 260, 260);
      }

      for (let i = 0; i < entities.length; i++) {
        const item = entities[i];
        if (item.kind === 'hades') {
          updateAndDrawSoul(ctx, item, width, height, pointer);
        } else {
          updateAndDrawBolt(ctx, item, width, height, pointer);
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  window.Olimpo.initAmbientSprites = initAmbientSprites;
})();
