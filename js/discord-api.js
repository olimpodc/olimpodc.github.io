/* =========================================================
   MONTE OLIMPO ⚡ — Integração Ao Vivo com Discord Widget API
   ========================================================= */

(() => {
  window.Olimpo = window.Olimpo || {};

  function updateInviteLinks(inviteUrl) {
    const links = document.querySelectorAll('[data-discord-invite]');
    links.forEach((link) => {
      link.setAttribute('href', inviteUrl);
    });
  }

  function updateOnlineCounters(count) {
    const counters = document.querySelectorAll('[data-online-count]');
    counters.forEach((el) => {
      el.textContent = String(count);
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
      const isHades = document.documentElement.getAttribute('data-domain') === 'hades';
      avatar.src = member.avatar_url || (isHades ? 'assets/img/brasao-hades.jpg' : 'assets/img/brasao-olimpo.jpg');
      avatar.alt = member.username || 'Guerreiro';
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
    const config = window.Olimpo.SERVER_CONFIG;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch(config.widgetApiUrl, {
        signal: controller.signal,
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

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
    }
  }

  window.Olimpo.initDiscordWidget = function initDiscordWidget() {
    fetchWidgetData();
    setInterval(fetchWidgetData, 60000);
  };
})();
