/* =========================================================
   MONTE OLIMPO ⚡ — Orquestrador Principal
   ========================================================= */

(() => {
  const {
    SERVER_CONFIG,
    SOVEREIGN_ROLES,
    ASCENSION_ROLES,
    OLYMPUS_DECREES,
    initDiscordWidget,
    initEffects,
    animateNumericElement,
    playThunder,
    playChime,
    triggerLightningFlash,
    isSoundEnabled,
    setSoundEnabled,
  } = window.Olimpo;

  const DOMAIN_KEY = 'olimpo-domain';
  const OATH_KEY = 'olimpo-oath';

  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (navbar) {
          navbar.classList.toggle('is-scrolled', y > 24);
        }
        if (backToTop) {
          backToTop.classList.toggle('is-visible', y > 460);
        }
      },
      { passive: true }
    );

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (toggle && navLinks) {
      const closeMobileMenu = () => {
        navLinks.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      };

      toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.textContent = isOpen ? '✕' : '☰';
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      document.addEventListener('click', (event) => {
        if (!navLinks.classList.contains('is-open')) return;
        if (navbar && !navbar.contains(event.target)) {
          closeMobileMenu();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
          closeMobileMenu();
          toggle.focus();
        }
      });
    }

    // Destaca o link ativo da seção visível
    if ('IntersectionObserver' in window && navLinks) {
      const links = Array.from(navLinks.querySelectorAll('a[href^="#"]'));
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            links.forEach((a) => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          });
        },
        { rootMargin: '-35% 0px -50% 0px' }
      );

      links.forEach((a) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) sectionObserver.observe(target);
      });
    }
  }

  function applyDomain(domain) {
    const isHades = domain === 'hades';
    if (isHades) {
      document.documentElement.setAttribute('data-domain', 'hades');
    } else {
      document.documentElement.removeAttribute('data-domain');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isHades ? '#9B6DFF' : '#F5B82E');
    }

    const faviconLink = document.querySelector('link[rel="icon"]');
    if (faviconLink) {
      faviconLink.setAttribute('href', isHades ? 'assets/svg/favicon-hades.svg' : 'assets/svg/favicon.svg');
    }

    document.title = isHades
      ? 'Monte Olimpo 🔱 — Domínio de Hades'
      : 'Monte Olimpo ⚡ — Servidor Oficial no Discord';

    const crestSrc = isHades ? 'assets/img/brasao-hades.jpg' : 'assets/img/brasao-zeus.jpg';
    const crestAlt = isHades ? 'Brasão Hades — Monte Olimpo' : 'Brasão Zeus — Monte Olimpo';
    document.querySelectorAll('[data-crest-image]').forEach((img) => {
      img.setAttribute('src', crestSrc);
      img.setAttribute('alt', crestAlt);
    });

    document.querySelectorAll('[data-brand-symbol]').forEach((el) => {
      el.textContent = isHades ? '🔱' : '⚡';
    });

    const domainBtn = document.getElementById('domain-toggle-btn');
    if (domainBtn) {
      const iconEl = domainBtn.querySelector('[data-domain-icon]');
      const labelEl = domainBtn.querySelector('[data-domain-label]');
      if (iconEl) iconEl.textContent = isHades ? '🔱' : '⚡';
      if (labelEl) labelEl.textContent = isHades ? 'Hades' : 'Zeus';
      domainBtn.setAttribute(
        'title',
        isHades ? 'Domínio de Hades ativo — clique para voltar a Zeus' : 'Domínio de Zeus ativo — clique para alternar para Hades'
      );
    }

    window.dispatchEvent(new CustomEvent('olimpo:domainchange', { detail: { domain } }));
  }

  function initDomainAndSound() {
    let savedDomain = 'zeus';
    try {
      savedDomain = localStorage.getItem(DOMAIN_KEY) === 'hades' ? 'hades' : 'zeus';
    } catch {
      savedDomain = 'zeus';
    }
    applyDomain(savedDomain);

    const domainBtn = document.getElementById('domain-toggle-btn');
    if (domainBtn) {
      domainBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-domain') === 'hades' ? 'hades' : 'zeus';
        const next = current === 'hades' ? 'zeus' : 'hades';
        try {
          localStorage.setItem(DOMAIN_KEY, next);
        } catch {
          /* Ignora indisponibilidade de storage */
        }
        applyDomain(next);
        if (triggerLightningFlash) triggerLightningFlash();
        if (playChime) playChime();
        showToast(next === 'hades' ? '🔱 Domínio de Hades ativado!' : '⚡ Domínio de Zeus restaurado!');
      });
    }

    const soundBtn = document.getElementById('sound-toggle-btn');
    const updateSoundUI = (enabled) => {
      if (!soundBtn) return;
      const iconEl = soundBtn.querySelector('[data-sound-icon]');
      if (iconEl) iconEl.textContent = enabled ? '🔊' : '🔇';
      soundBtn.classList.toggle('is-muted', !enabled);
      soundBtn.setAttribute('aria-pressed', String(enabled));
    };

    if (soundBtn && isSoundEnabled && setSoundEnabled) {
      updateSoundUI(isSoundEnabled());
      soundBtn.addEventListener('click', () => {
        const next = !isSoundEnabled();
        setSoundEnabled(next);
        updateSoundUI(next);
        if (next && playChime) playChime();
        showToast(next ? '🔊 Efeitos sonoros ativados' : '🔇 Efeitos sonoros silenciados');
      });
    }
  }

  function createRoleCard(role, isInteractive = false) {
    const card = document.createElement('article');
    card.className = `marble-card role-card${isInteractive ? ' is-interactive' : ''}`;
    card.style.setProperty('--role-accent', role.color);
    if (isInteractive) {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed', 'false');
    }

    const top = document.createElement('div');
    top.className = 'role-top';

    const shield = document.createElement('div');
    shield.className = 'role-shield';
    shield.textContent = role.icon;

    const badge = document.createElement('span');
    badge.className = 'role-count';
    badge.textContent = role.badge;

    top.append(shield, badge);

    const name = document.createElement('h4');
    name.className = 'role-name';
    name.textContent = role.name;

    const desc = document.createElement('p');
    desc.className = 'role-desc';
    desc.textContent = role.description;

    const step = document.createElement('div');
    step.className = 'role-step';
    step.textContent = isInteractive ? `${role.step} • Clique pra bênção` : role.step;

    card.append(top, name, desc, step);
    return card;
  }

  function renderPantheon() {
    const sovereignGrid = document.getElementById('sovereign-grid');
    const ascensionGrid = document.getElementById('ascension-grid');
    const modalEl = document.getElementById('blessing-modal');
    const modalIcon = document.getElementById('blessing-modal-icon');
    const modalTitle = document.getElementById('blessing-modal-title');
    const modalQuote = document.getElementById('blessing-modal-quote');

    if (sovereignGrid) {
      const sovereignCards = [];
      let lastTriggerCard = null;

      const closeBlessingModal = () => {
        if (!modalEl || !modalEl.classList.contains('is-open')) return;
        modalEl.classList.remove('is-open');
        modalEl.setAttribute('aria-hidden', 'true');
        sovereignCards.forEach((c) => {
          c.classList.remove('is-selected');
          c.setAttribute('aria-pressed', 'false');
        });
        if (lastTriggerCard) {
          lastTriggerCard.focus();
          lastTriggerCard = null;
        }
      };

      const openBlessingModal = (role, activeCard) => {
        lastTriggerCard = activeCard;
        sovereignCards.forEach((c) => {
          const isMatch = c === activeCard;
          c.classList.toggle('is-selected', isMatch);
          c.setAttribute('aria-pressed', String(isMatch));
        });

        if (modalEl && modalIcon && modalTitle && modalQuote) {
          modalEl.style.setProperty('--oracle-accent', role.color);
          modalIcon.textContent = role.icon;
          modalTitle.textContent = `Bênção de ${role.name}`;
          modalQuote.textContent = role.blessing || role.description;
          modalEl.classList.add('is-open');
          modalEl.setAttribute('aria-hidden', 'false');

          const primaryCloseBtn = modalEl.querySelector('.blessing-close-btn');
          if (primaryCloseBtn) primaryCloseBtn.focus();
        }
      };

      if (modalEl) {
        modalEl.querySelectorAll('[data-close-blessing]').forEach((btn) => {
          btn.addEventListener('click', closeBlessingModal);
        });

        modalEl.addEventListener('click', (event) => {
          if (event.target === modalEl) {
            closeBlessingModal();
          }
        });

        document.addEventListener('keydown', (event) => {
          if (event.key === 'Escape' && modalEl.classList.contains('is-open')) {
            closeBlessingModal();
          }
        });
      }

      SOVEREIGN_ROLES.forEach((role) => {
        const card = createRoleCard(role, true);
        sovereignCards.push(card);

        card.addEventListener('click', () => openBlessingModal(role, card));
        card.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openBlessingModal(role, card);
          }
        });

        sovereignGrid.appendChild(card);
      });
    }

    if (ascensionGrid) {
      ASCENSION_ROLES.forEach((role) => ascensionGrid.appendChild(createRoleCard(role, false)));
    }
  }

  function renderDecrees() {
    const grid = document.getElementById('decrees-grid');
    if (!grid) return;

    grid.innerHTML = '';

    OLYMPUS_DECREES.forEach((decree) => {
      const card = document.createElement('article');
      card.className = 'marble-card decree-card';
      card.tabIndex = 0;

      const icon = document.createElement('div');
      icon.className = 'decree-icon';
      icon.textContent = decree.icon;

      const content = document.createElement('div');

      const num = document.createElement('div');
      num.className = 'decree-num';
      num.textContent = `Decreto ${decree.roman}`;

      const title = document.createElement('h3');
      title.className = 'decree-title';
      title.textContent = decree.title;

      const text = document.createElement('p');
      text.className = 'decree-text';
      text.textContent = decree.text;

      content.append(num, title, text);
      card.append(icon, content);

      const toggleHighlight = () => {
        card.classList.toggle('is-highlighted');
      };

      card.addEventListener('click', toggleHighlight);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleHighlight();
        }
      });

      grid.appendChild(card);
    });
  }

  function initDecreesActions() {
    const oathBtn = document.getElementById('swear-oath-btn');
    const oathMessage = document.getElementById('oath-confirmed');

    renderDecrees();

    if (oathBtn && oathMessage) {
      const sealOath = (silent = false) => {
        oathMessage.classList.add('is-visible');
        oathBtn.textContent = '⚡ Juramento Selado no Olimpo';
        if (!silent) {
          try {
            localStorage.setItem(OATH_KEY, 'sealed');
          } catch {
            /* Ignora indisponibilidade de storage */
          }
          if (triggerLightningFlash) triggerLightningFlash();
          if (playThunder) playThunder();
          showToast('⚔️ Honra, Glória e Lealdade! Bem-vindo aos Espartanos.');
        }
      };

      try {
        if (localStorage.getItem(OATH_KEY) === 'sealed') {
          sealOath(true);
        }
      } catch {
        /* Ignora indisponibilidade de storage */
      }

      oathBtn.addEventListener('click', () => sealOath(false));
    }
  }

  function initCommunityLinks() {
    if (!SERVER_CONFIG || !SERVER_CONFIG.whatsappInvite) return;
    document.querySelectorAll('[data-whatsapp-invite]').forEach((link) => {
      link.setAttribute('href', SERVER_CONFIG.whatsappInvite);
    });
  }

  function initHeroCounters() {
    if (!animateNumericElement) return;
    document.querySelectorAll('[data-animate-static]').forEach((el) => {
      const target = Number(el.getAttribute('data-animate-static'));
      el.textContent = '0';
      animateNumericElement(el, target);
    });
    document.querySelectorAll('[data-total-members]').forEach((el) => {
      el.textContent = '0+';
      animateNumericElement(el, 60, '+');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initDomainAndSound();
    initNavbar();
    initCommunityLinks();
    initHeroCounters();
    renderPantheon();
    initDecreesActions();
    initDiscordWidget();
    initEffects();
  });
})();
