# Documentação de Funcionalidades — Monte Olimpo ⚡

Este documento registra a arquitetura front-end, as funcionalidades interativas e as diretrizes de responsividade implementadas no site oficial da comunidade **Monte Olimpo** (`olimpodc.github.io`).

---

## 1. Estrutura Modular

- **`index.html`**: Estrutura semântica principal dividida em Navbar, Hero, Panteão & Trilha de Ascensão, Decretos Sagrados, Arena Ao Vivo (Discord) e Rodapé, incluindo metadados Open Graph e Twitter Card (`1200×630`).
- **`css/`**:
  - `tokens.css`: Variáveis globais de paleta (Domínio de Zeus ⚡ em ouro imperial e Domínio de Hades 🔱 em roxo abissal), cores oficiais de cargos e tipografia.
  - `base.css`: Reset, prevenção de *overflow* horizontal (`overflow-x: clip`), divisores com greca grega e tipografia fluida de cabeçalhos.
  - `components.css`: Botões temáticos, cards de mármore escuro, indicadores ao vivo, *toast* de notificações e botão de retorno ao topo.
  - `sections.css`: Layout das seções e *breakpoints* responsivos (`980px`, `820px`, `560px` e `360px`).
  - `animations.css`: *Keyframes* atmosféricos, *scroll reveal* e clarões divinos (`zeus`, `hera`, `hades`).
- **`js/`**:
  - `lore-data.js`: Configurações de API do servidor Discord, cargos do Conselho Supremo (com descrições e bênçãos), cargos de Ascensão e os 8 Decretos do Olimpo.
  - `discord-api.js`: Consulta paralela ao Widget Oficial (`widget.json`) e à API de Convite (`with_counts=true`) para exibir membros online, total exato de membros do servidor, canais de voz ativos e lista de guerreiros conectados, com contadores numéricos animados.
  - `effects.js`: Sistema de fagulhas originais em `<canvas>` (mantido como *fallback*), *scroll reveal* e efeito visual de clarão de relâmpago (`triggerLightningFlash`) sem efeitos sonoros.
  - `ambient-sprites.js`: Módulo independente e reversível que substitui as fagulhas por **poeira divina e lâminas de ouro flutuando em rotação 3D suave** no domínio de Zeus e **almas errantes com cauda ondulante** no domínio de Hades.
  - `main.js`: Orquestração de tema Zeus/Hades, menu mobile acessível, interação nos cards dos Deuses Soberanos com modal flutuante de bênção e selo de juramento persistente em `localStorage`.

---

## 2. Funcionalidades Evoluídas

### 2.1. Contadores Animados e Contagem Real de Membros
- Ao abrir a página, os indicadores do Hero animam suavemente a partir de `0` usando interpolação cúbica (`easeOutCubic`) e cancelamento automático de *frames* concorrentes (`cancelAnimationFrame`).
- A contagem total de guerreiros utiliza o campo `approximate_member_count` da API pública de convite do Discord (`https://discord.com/api/v10/invites/9cfdjsh7n3?with_counts=true`), substituindo o valor estático pelo número real de membros.

### 2.2. Sprites Ambientais por Domínio (`js/ambient-sprites.js`) e Performance Mobile
- Módulo 100% isolado que diferencia a atmosfera visual no `<canvas id="olympus-canvas">` conforme o domínio ativo:
  - **Domínio de Zeus ⚡**: Lâminas delicadas de folha de ouro e grãos finos de poeira divina que sobem lentamente girando no próprio eixo em 3D suave, refletindo a luz quente sem tremedeira ou poluição visual.
  - **Domínio de Hades 🔱**: Almas errantes delicadas com núcleo pulsante, micro-partícula em órbita, cauda ectoplásmica suave e grãos finos de poeira abissal, calibradas exatamente com a mesma velocidade serena e densidade visual do modo Zeus.
- **Reversibilidade imediata**: Caso deseje retornar às fagulhas clássicas de `effects.js`, basta remover ou comentar a linha `<script defer src="js/ambient-sprites.js"></script>` no `index.html`.
- Em desktops (`(hover: hover) and (pointer: fine)`), o movimento do mouse projeta uma aura radial sutil e reage levemente nos elementos próximos; em telas móveis (`< 768px`), a contagem reduz para `10` elementos simultâneos mantendo 60fps sem poluir a leitura.

### 2.3. Panteão e Trilha de Ascensão Interativos (Mensagens Flutuantes)
- Os cards do **Conselho Supremo** (**ZEUS O SUPREMO**, **HERA A RAINHA**, **HADES O SOBERANO**) exibem `Clique pra bênção`, e os cards da **Trilha de Ascensão dos Guerreiros** (**ESPARTANOS**, **SEMI-DEUSES**, **TITÃ**) exibem `Clique pra ler`.
- Ao clicar ou pressionar `Enter`/`Espaço` em qualquer um dos 6 cargos:
  - Destaca o card selecionado com a cor oficial do cargo;
  - Abre a janela flutuante centralizada (`#blessing-modal`) estilizada com a cor específica do cargo (`--oracle-accent`), ajustando automaticamente o selo superior (`Bênção Divina` ou `Degrau I/II/III`), o título e a citação épica, sem emitir som nem piscar a tela;
  - Permite ler tranquilamente a mensagem e fechar pelo botão **Fechar**, pelo ícone `✕`, clicando fora do card ou pressionando `Esc`.

### 2.4. Banner Open Graph (`1200×630`)
- Arte dedicada salva em `assets/img/og-card.jpg` (`1200×630`, < 180 KB) com tags Open Graph completas (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt` e `og:locale`) posicionadas em linha única no topo do `<head>` antes da CSP, garantindo card grande de capa sem cortes no WhatsApp e no Discord.

---

## 3. Responsividade Mobile (`320px+`)

- **Navbar sem conflito de `backdrop-filter`**: O desfoque de vidro da barra superior é aplicado via pseudo-elemento `.navbar::before`, impedindo que navegadores mobile (Chrome Android / Safari iOS) confinem o menu `position: fixed` dentro dos `66px` do cabeçalho.
- **Cabeçalho limpo e proporcional**: Exibe exclusivamente o título tipográfico **MONTE OLIMPO** em gradiente dourado clássico (sem brasão ou ícones ao lado e sem botão de som), mantendo alternador de domínio e menu hambúrguer perfeitamente encaixados em qualquer largura de tela, movendo o botão principal de entrada no Discord para o menu expansível em celulares (`<= 560px`).
- **Prevenção de quebra em CSS Grid**: Aplicação de `min-width: 0` em todos os cards e painéis de grid (`.live-panel`, `.widget-frame-card`, `.role-card`, `.decree-card`, `.channel-pill`) para impedir que textos com `ellipsis` ou o `iframe` do Discord expandam a largura do *viewport*.
- **Botões e Controles Empilhados**: Grupos de CTA (`.hero-cta`, `.oath-actions`, `.live-actions`) ocupam `100%` da largura útil em telas pequenas, com espaçamento ergonômico para toque.
