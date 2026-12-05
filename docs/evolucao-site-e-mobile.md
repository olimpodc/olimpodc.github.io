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
  - `effects.js`: Sistema de partículas em `<canvas>` com reação ao cursor em dispositivos desktop, otimização automática para telas *touch* e efeito visual de clarão de relâmpago (`triggerLightningFlash`) sem efeitos sonoros.
  - `main.js`: Orquestração de tema Zeus/Hades, menu mobile acessível, interação nos cards dos Deuses Soberanos com modal flutuante de bênção e selo de juramento persistente em `localStorage`.

---

## 2. Funcionalidades Evoluídas

### 2.1. Contadores Animados e Contagem Real de Membros
- Ao abrir a página, os indicadores do Hero animam suavemente a partir de `0` usando interpolação cúbica (`easeOutCubic`) e cancelamento automático de *frames* concorrentes (`cancelAnimationFrame`).
- A contagem total de guerreiros utiliza o campo `approximate_member_count` da API pública de convite do Discord (`https://discord.com/api/v10/invites/9cfdjsh7n3?with_counts=true`), substituindo o valor estático pelo número real de membros.

### 2.2. Partículas Interativas e Performance Mobile
- O `<canvas id="olympus-canvas">` renderiza brasas nas cores do domínio ativo (ouro ou roxo).
- Em desktops (`(hover: hover) and (pointer: fine)`), o movimento do mouse projeta uma aura radial sutil e atrai levemente as partículas próximas.
- Em telas móveis (`< 768px` ou *touch*), a quantidade de partículas é reduzida automaticamente e a aura de cursor fica desativada para preservar fluidez de 60fps e evitar artefatos visuais fixos após o toque.

### 2.3. Conselho Supremo Interativo (Mensagem Flutuante de Bênção)
- Os cards de **ZEUS O SUPREMO**, **HERA A RAINHA** e **HADES O SOBERANO** exibem a indicação `Clique pra bênção`.
- Ao clicar ou pressionar `Enter`/`Espaço` em qualquer divindade:
  - Destaca o card com a cor oficial do cargo;
  - Abre a janela flutuante centralizada (`#blessing-modal`) estilizada com a cor da divindade (`--oracle-accent`), sem emitir som nem piscar a tela;
  - Permite ler tranquilamente a bênção exclusiva e fechar pelo botão **Fechar**, pelo ícone `✕`, clicando fora do card ou pressionando `Esc`.

### 2.4. Banner Open Graph (`1200×630`)
- Arte dedicada salva em `assets/img/og-banner.jpg` (`1200×630`), garantindo pré-visualização *widescreen* nítida e sem cortes ao compartilhar `https://olimpodc.github.io/` no Discord, WhatsApp e redes sociais.

---

## 3. Responsividade Mobile (`320px+`)

- **Navbar sem conflito de `backdrop-filter`**: O desfoque de vidro da barra superior é aplicado via pseudo-elemento `.navbar::before`, impedindo que navegadores mobile (Chrome Android / Safari iOS) confinem o menu `position: fixed` dentro dos `66px` do cabeçalho.
- **Cabeçalho limpo e proporcional**: Exibe exclusivamente o título tipográfico **MONTE OLIMPO** em gradiente dourado clássico (sem brasão ou ícones ao lado e sem botão de som), mantendo alternador de domínio e menu hambúrguer perfeitamente encaixados em qualquer largura de tela, movendo o botão principal de entrada no Discord para o menu expansível em celulares (`<= 560px`).
- **Prevenção de quebra em CSS Grid**: Aplicação de `min-width: 0` em todos os cards e painéis de grid (`.live-panel`, `.widget-frame-card`, `.role-card`, `.decree-card`, `.channel-pill`) para impedir que textos com `ellipsis` ou o `iframe` do Discord expandam a largura do *viewport*.
- **Botões e Controles Empilhados**: Grupos de CTA (`.hero-cta`, `.oath-actions`, `.live-actions`) ocupam `100%` da largura útil em telas pequenas, com espaçamento ergonômico para toque.
