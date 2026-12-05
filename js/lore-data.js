/* =========================================================
   MONTE OLIMPO ⚡ — Dados Oficiais do Servidor
   ========================================================= */

window.Olimpo = window.Olimpo || {};

window.Olimpo.SERVER_CONFIG = {
  guildId: '758513522216534046',
  widgetApiUrl: 'https://discord.com/api/guilds/758513522216534046/widget.json',
  inviteApiUrl: 'https://discord.com/api/v10/invites/9cfdjsh7n3?with_counts=true',
  fallbackInvite: 'https://discord.gg/9cfdjsh7n3',
  whatsappInvite: 'https://chat.whatsapp.com/Ez5RgbILWZA9J4gGfzuOxn',
};

window.Olimpo.SOVEREIGN_ROLES = [
  {
    id: 'zeus',
    name: 'ZEUS O SUPREMO',
    icon: '⚡',
    color: 'var(--role-zeus)',
    badge: 'Conselho Supremo',
    description:
      'Rei absoluto dos céus e senhor dos relâmpagos. Sua voz dita a ordem do panteão, sua justiça é implacável e nenhum mortal ousa desafiar a soberania do trono dourado do Olimpo.',
    blessing:
      '“Ergam suas armas sob o meu trovão. Aquele que caminha com honra e respeito jamais temerá a fúria dos céus.”',
    step: 'Autoridade Máxima',
  },
  {
    id: 'hera',
    name: 'HERA A RAINHA',
    icon: '👑',
    color: 'var(--role-hera)',
    badge: 'Conselho Supremo',
    description:
      'Rainha soberana do Olimpo e guardiã da lealdade, da união e da irmandade que mantém firme cada guerreiro dentro dos portões sagrados.',
    blessing:
      '“A verdadeira glória nasce da lealdade entre irmãos. Protejam a irmandade, e o Olimpo os coroará com imortalidade.”',
    step: 'Regência Divina',
  },
  {
    id: 'hades',
    name: 'HADES O SOBERANO',
    icon: '🔱',
    color: 'var(--role-hades)',
    badge: 'Conselho Supremo',
    description:
      'Soberano das profundezas e senhor da justiça implacável. Vigia o cumprimento das leis sagradas e garante o equilíbrio eterno do reino.',
    blessing:
      '“Das sombras eu observo cada juramento. Quebrá-los traz minha sentença; honrá-los garante meu respeito eterno.”',
    step: 'Justiça do Submundo',
  },
];

window.Olimpo.ASCENSION_ROLES = [
  {
    id: 'espartanos',
    name: 'ESPARTANOS',
    icon: '🛡️',
    color: 'var(--role-espartano)',
    badge: 'Base do Exército',
    description:
      'A porta de entrada da irmandade. Guerreiros de honra, força e lealdade que iniciam sua jornada rumo à imortalidade.',
    modalEyebrow: 'Degrau I — Iniciação',
    modalTitle: 'Juramento dos ESPARTANOS',
    blessing:
      '“Nenhum guerreiro nasce lenda. Empunhe seu escudo, honre cada irmão nas arenas e dê o primeiro passo rumo à glória eterna do Monte Olimpo.”',
    ctaLabel: 'Clique pra ler',
    step: 'Degrau I — Iniciação',
  },
  {
    id: 'semideuses',
    name: 'SEMI-DEUSES',
    icon: '⚔️',
    color: 'var(--role-semideus)',
    badge: 'Elite Ascendente',
    description:
      'Heróis que se destacaram nas arenas, nas conversas e na convivência, despertando a centelha divina do Olimpo.',
    modalEyebrow: 'Degrau II — Ascensão',
    modalTitle: 'Despertar dos SEMI-DEUSES',
    blessing:
      '“O sangue comum já ficou para trás. Sua presença ecoa nos templos, sua voz inspira respeito e os próprios deuses já reconhecem o seu valor em batalha.”',
    ctaLabel: 'Clique pra ler',
    step: 'Degrau II — Ascensão',
  },
  {
    id: 'tita',
    name: 'TITÃ',
    icon: '🏛️',
    color: 'var(--role-titan)',
    badge: 'Ápice do Panteão',
    description:
      'Lendas vivas do servidor que alcançaram o respeito supremo dos deuses e gravaram seu nome na história do Olimpo.',
    modalEyebrow: 'Degrau III — Imortalidade',
    modalTitle: 'Legado do TITÃ',
    blessing:
      '“Poucos mortais alcançam o topo sagrado. Como Titã, seu nome está cravado nas colunas do Olimpo — pilar inabalável de honra, lealdade e imortalidade.”',
    ctaLabel: 'Clique pra ler',
    step: 'Degrau III — Imortalidade',
  },
];

window.Olimpo.OLYMPUS_DECREES = [
  {
    roman: 'I',
    icon: '⚡',
    title: 'Respeito aos Habitantes',
    text: 'Respeite todos os mortais, heróis e deuses. Não serão tolerados preconceitos, discriminação ou ataques pessoais.',
  },
  {
    roman: 'II',
    icon: '🦉',
    title: 'Sabedoria acima do Caos',
    text: 'Conteúdos ofensivos, impróprios, preconceituosos ou que prejudiquem a comunidade serão punidos.',
  },
  {
    roman: 'III',
    icon: '🍷',
    title: 'O Banquete Não é Guerra',
    text: 'Brincadeiras são permitidas, mas ofensas e comportamentos tóxicos não.',
  },
  {
    roman: 'IV',
    icon: '🪽',
    title: 'Hermes Não Entrega Spam',
    text: 'Evite flood, spam, divulgação não autorizada e marcações excessivas.',
  },
  {
    roman: 'V',
    icon: '🏛️',
    title: 'Respeite os Templos',
    text: 'Cada canal possui sua finalidade. Utilize os locais corretos para cada assunto.',
  },
  {
    roman: 'VI',
    icon: '⚔️',
    title: 'Guerras Apenas na Arena',
    text: 'Discussões são normais, mas perseguições, provocações e conflitos pessoais não serão aceitos.',
  },
  {
    roman: 'VII',
    icon: '🔨',
    title: 'Artefatos Proibidos',
    text: 'Golpes, links maliciosos, conteúdos ilegais ou qualquer ação prejudicial resultarão em punição.',
  },
  {
    roman: 'VIII',
    icon: '🌊',
    title: 'Preserve o Equilíbrio',
    text: 'Ajude a manter o Olimpo um ambiente amigável, divertido e acolhedor.',
  },
];
