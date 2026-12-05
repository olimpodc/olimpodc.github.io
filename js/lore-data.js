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

window.Olimpo.LEGAL_DOCUMENTS = {
  privacidade: {
    eyebrow: 'Lei Geral de Proteção de Dados (Lei nº 13.709/2018)',
    title: 'Aviso de Privacidade & LGPD',
    sections: [
      {
        heading: '1. Natureza Estática e Minimização de Dados',
        body: 'Esta página é uma vitrine institucional estática da comunidade recreativa Monte Olimpo. Não realizamos cadastro, login, coleta de formulários, venda de produtos nem rastreamento publicitário ou analytics próprios.',
      },
      {
        heading: '2. Armazenamento Local Estritamente Funcional',
        body: 'Utilizamos apenas o armazenamento local do seu próprio navegador (localStorage) para lembrar sua preferência visual de tema (Zeus ou Hades) e a marcação simbólica de leitura dos decretos. Esses valores nunca são enviados a servidores próprios e podem ser apagados a qualquer momento no botão abaixo.',
      },
      {
        heading: '3. Serviços de Terceiros e Transferência Internacional',
        body: 'Para funcionamento técnico, a página é hospedada no GitHub Pages (GitHub, Inc., EUA — que processa logs técnicos padrão de rede/TLS por segurança), carrega fontes do Google Fonts (Google LLC) e exibe o Widget Oficial do Discord (Discord Inc., EUA), que mostra apenas os membros online e canais públicos conforme as configurações de privacidade de cada conta no Discord.',
      },
      {
        heading: '4. Direitos do Titular e Canal de Contato',
        body: 'Para dúvidas, solicitações relacionadas à exibição no servidor ou exercício de direitos previstos na LGPD, entre em contato diretamente com o Conselho Supremo (Administração) dentro do servidor oficial Monte Olimpo no Discord (discord.gg/9cfdjsh7n3).',
      },
    ],
  },
  termos: {
    eyebrow: 'Regras de Uso, Faixa Etária e Propriedade Intelectual',
    title: 'Termos de Uso da Página',
    sections: [
      {
        heading: '1. Finalidade Comunitária Sem Fins Comerciais',
        body: 'O Monte Olimpo é uma comunidade recreativa e gratuita no Discord. Este site tem caráter exclusivamente informativo para apresentar a hierarquia, os 8 Decretos Sagrados e os convites oficiais.',
      },
      {
        heading: '2. Convivência e Classificação Etária (ECA Digital)',
        body: 'Ao ingressar no servidor do Discord ou grupo vinculado, o participante concorda em cumprir os Decretos do Monte Olimpo e os Termos de Serviço e Diretrizes da Comunidade do Discord, respeitando a idade mínima exigida pela plataforma e pela legislação brasileira vigente (incluindo a Lei nº 15.211/2025). O servidor não comercializa nem disponibiliza conteúdos proibidos a menores.',
      },
      {
        heading: '3. Links Externos e Disponibilidade',
        body: 'Os links externos direcionam apenas aos canais oficiais no Discord e no WhatsApp, sujeitos aos termos e políticas de privacidade de suas respectivas plataformas.',
      },
      {
        heading: '4. Direitos Autorais e Licenças',
        body: 'As identidades visuais e textos temáticos pertencem à comunidade Monte Olimpo. As famílias tipográficas Cinzel, Cinzel Decorative e Plus Jakarta Sans são utilizadas sob licença aberta SIL Open Font License 1.1 (Google Fonts). Discord e WhatsApp são marcas registradas de seus respectivos proprietários.',
      },
    ],
  },
};
