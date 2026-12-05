/* =========================================================
   MONTE OLIMPO ⚡ — Integração Ao Vivo com Discord Widget API
   ========================================================= */

(() => {
  window.Olimpo = window.Olimpo || {};

  let isFetching = false;

  function isSafeDiscordInvite(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:') return false;
      return ['discord.gg', 'www.discord.gg', 'discord.com', 'discordapp.com'].includes(
        parsed.hostname.toLowerCase()
      );
    } catch {
      return false;
    }
  }

  function isSafeDiscordImage(rawUrl) {
    if (typeof rawUrl !== 'string' || !rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:') return false;
      const host = parsed.hostname.toLowerCase();
      return (
        host.endsWith('.discordapp.com') ||
        host.endsWith('.discordapp.net') ||
        host.endsWith('.discord.com')
      );
    } catch {
      return false;
    }
  }

  function updateInviteLinks(inviteUrl) {
    const fallback = window.Olimpo.SERVER_CONFIG
      ? window.Olimpo.SERVER_CONFIG.fallbackInvite
      : 'https://discord.gg/9cfdjsh7n3';
    const safeUrl = isSafeDiscordInvite(inviteUrl) ? inviteUrl : fallback;
    const links = document.querySelectorAll('[data-discord-invite]');
    links.forEach((link) => {
      link.setAttribute('href', safeUrl);
    });
  }

  function animateNumericElement(el, targetValue, suffix = '') {
    if (el._animFrameId) {
      cancelAnimationFrame(el._animFrameId);
      el._animFrameId = null;
    }

    const target = Number(targetValue);
    if (!Number.isFinite(target)) {
      el.textContent = `${targetValue}${suffix}`;
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const currentParsed = parseInt(String(el.textContent).replace(/\D/g, ''), 10);
    const start = Number.isFinite(currentParsed) ? currentParsed : 0;
    if (start === target && el.textContent === `${target}${suffix}`) return;

    const duration = 900;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (target - start) * eased);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) {
        el._animFrameId = requestAnimationFrame(step);
      } else {
        el._animFrameId = null;
      }
    }

    el._animFrameId = requestAnimationFrame(step);
  }

  function updateOnlineCounters(count) {
    const counters = document.querySelectorAll('[data-online-count]');
    counters.forEach((el) => {
      if (typeof count === 'number' && el.hasAttribute('data-animate-count')) {
        animateNumericElement(el, count);
      } else {
        el.textContent = String(count);
      }
    });
  }

  function updateTotalMemberCounters(count) {
    if (typeof count !== 'number' || count <= 0) return;
    document.querySelectorAll('[data-total-members]').forEach((el) => {
      animateNumericElement(el, count);
    });
  }

  function renderChannels(channels = [], members = []) {
    const container = document.getElementById('live-channels');
    if (!container) return;

    container.innerHTML = '';

    if (!channels.length) {
      const empty = document.createElement('div');
      empty.className = 'channel-pill';
      empty.textContent = 'Nenhum templo de voz visível no momento';
      container.appendChild(empty);
      return;
    }

    const occupancy = new Map();
    members.forEach((member) => {
      if (member.channel_id) {
        occupancy.set(member.channel_id, (occupancy.get(member.channel_id) || 0) + 1);
      }
    });

    channels
      .slice()
      .sort((a, b) => a.position - b.position)
      .slice(0, 6)
      .forEach((channel) => {
        const activeUsers = occupancy.get(channel.id) || 0;
        const pill = document.createElement('div');
        pill.className = `channel-pill${activeUsers > 0 ? ' has-users' : ''}`;

        const nameSpan = document.createElement('span');
        nameSpan.textContent = `🔊 ${channel.name}`;

        const countSpan = document.createElement('strong');
        countSpan.textContent = activeUsers > 0 ? `${activeUsers} ativo(s)` : 'Livre';

        pill.append(nameSpan, countSpan);
        container.appendChild(pill);
      });
  }

  function renderMembers(members = []) {
    const container = document.getElementById('live-members');
    if (!container) return;

    container.innerHTML = '';

    if (!members.length) {
      const empty = document.createElement('div');
      empty.className = 'member-item';
      empty.textContent = 'Nenhum guerreiro visível no widget agora.';
      container.appendChild(empty);
      return;
    }

    members.slice(0, 24).forEach((member) => {
      const item = document.createElement('div');
      item.className = 'member-item';

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'member-avatar-wrap';

      const avatar = document.createElement('img');
      avatar.className = 'member-avatar';
      avatar.width = 34;
      avatar.height = 34;
      avatar.decoding = 'async';
      const isHades = document.documentElement.getAttribute('data-domain') === 'hades';
      const fallbackCrest = isHades ? 'assets/img/brasao-hades.jpg' : 'assets/img/brasao-zeus.jpg';
      avatar.src = isSafeDiscordImage(member.avatar_url) ? member.avatar_url : fallbackCrest;
      avatar.onerror = () => {
        avatar.onerror = null;
        avatar.src = fallbackCrest;
      };
      avatar.alt = member.username ? `Avatar de ${member.username}` : 'Avatar de guerreiro';
      avatar.loading = 'lazy';

      const status = document.createElement('span');
      const safeStatus = ['online', 'idle', 'dnd'].includes(member.status) ? member.status : 'online';
      status.className = `member-status ${safeStatus}`;

      avatarWrap.append(avatar, status);

      const info = document.createElement('div');
      info.className = 'member-info';

      const name = document.createElement('div');
      name.className = 'member-name';
      name.textContent = member.username || 'Espartano';

      info.appendChild(name);

      if (member.game && member.game.name) {
        const game = document.createElement('div');
        game.className = 'member-game';
        game.textContent = `🎮 ${member.game.name}`;
        info.appendChild(game);
      }

      item.append(avatarWrap, info);
      container.appendChild(item);
    });
  }

  async function fetchWidgetData() {
    if (isFetching) return;
    isFetching = true;
    const config = window.Olimpo.SERVER_CONFIG;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const [widgetResult, inviteResult] = await Promise.allSettled([
        fetch(config.widgetApiUrl, { signal: controller.signal, cache: 'no-store' }),
        config.inviteApiUrl
          ? fetch(config.inviteApiUrl, { signal: controller.signal, cache: 'no-store' })
          : Promise.resolve(null),
      ]);

      let onlineFromInvite = null;
      if (inviteResult.status === 'fulfilled' && inviteResult.value && inviteResult.value.ok) {
        const inviteData = await inviteResult.value.json();
        if (typeof inviteData.approximate_member_count === 'number') {
          updateTotalMemberCounters(inviteData.approximate_member_count);
        }
        if (typeof inviteData.approximate_presence_count === 'number') {
          onlineFromInvite = inviteData.approximate_presence_count;
        }
      }

      if (widgetResult.status !== 'fulfilled' || !widgetResult.value.ok) {
        if (onlineFromInvite !== null) {
          updateOnlineCounters(onlineFromInvite);
        }
        throw new Error('Widget unavailable');
      }

      const data = await widgetResult.value.json();

      const guildNameEl = document.getElementById('live-guild-name');
      if (guildNameEl && data.name) {
        guildNameEl.textContent = data.name;
      }

      const inviteUrl = data.instant_invite || config.fallbackInvite;
      updateInviteLinks(inviteUrl);

      const onlineCount =
        typeof data.presence_count === 'number'
          ? data.presence_count
          : Array.isArray(data.members)
            ? data.members.length
            : onlineFromInvite !== null
              ? onlineFromInvite
              : '--';

      updateOnlineCounters(onlineCount);
      renderChannels(data.channels || [], data.members || []);
      renderMembers(data.members || []);
    } catch {
      updateInviteLinks(config.fallbackInvite);

      const channelsContainer = document.getElementById('live-channels');
      if (channelsContainer && channelsContainer.children.length <= 1) {
        channelsContainer.innerHTML = '';
        const fallbackChannel = document.createElement('div');
        fallbackChannel.className = 'channel-pill';
        fallbackChannel.textContent = '🔊 Use o widget ao lado ou entre via convite';
        channelsContainer.appendChild(fallbackChannel);
      }

      const membersContainer = document.getElementById('live-members');
      if (membersContainer && membersContainer.children.length <= 1) {
        membersContainer.innerHTML = '';
        const fallbackMember = document.createElement('div');
        fallbackMember.className = 'member-item';
        fallbackMember.textContent = 'Status ao vivo disponível pelo widget oficial ao lado.';
        membersContainer.appendChild(fallbackMember);
      }
    } finally {
      clearTimeout(timeout);
      isFetching = false;
    }
  }

  window.Olimpo.animateNumericElement = animateNumericElement;

  window.Olimpo.initDiscordWidget = function initDiscordWidget() {
    fetchWidgetData();
    setInterval(fetchWidgetData, 60000);
  };
})();
