# Checklist de Publicação e Conformidade — Monte Olimpo ⚡

Este documento registra a verificação pré-publicação do site estático **Monte Olimpo** (`https://olimpodc.github.io/`), adequando cada exigência técnica, de segurança, privacidade (LGPD), acessibilidade (ABNT NBR 17225 / WCAG 2.2), SEO e operação ao escopo real do projeto (**página institucional estática de comunidade recreativa no Discord, sem login, sem banco de dados próprio e sem e-commerce**).

> *Nota: Este documento organiza as medidas técnicas e informativas aplicadas ao projeto e não substitui consultoria jurídica formal caso o escopo do site mude no futuro (ex.: criação de loja, área logada ou coleta de cadastros).*

---

## 1. Código e Lógica
- **Sintaxe e integridade**: Todos os módulos JS (`lore-data.js`, `discord-api.js`, `effects.js`, `ambient-sprites.js`, `main.js`) validados sem erros e sem `console.log`, dados de teste ou modo *debug*.
- **Casos de borda e rede lenta**:
  - Trava `isFetching` e `AbortController` (`8s` de *timeout*) em `js/discord-api.js`, evitando empilhamento de chamadas em conexões móveis lentas.
  - Cancelamento de quadros (`cancelAnimationFrame`) em `animateNumericElement` contra cliques ou atualizações simultâneas.
  - *Fallback* gracioso de textos, canais, convite permanente e imagem de avatar (`onerror`) caso a API do Discord esteja indisponível, sem expor erros internos ao visitante.
- **Regras de negócio / Moeda / Sessão**: *Não aplicável* (não há transações financeiras, banco de dados ou sessão autenticada).

---

## 2. Segurança (Referência OWASP Top 10:2025)
- **HTTPS + HSTS**: Fornecidos nativamente pela infraestrutura do GitHub Pages (`olimpodc.github.io`), com renovação automática de certificado TLS.
- **Content-Security-Policy (CSP) e Referrer-Policy**:
  - Aplicada via `<meta http-equiv="Content-Security-Policy">` em `index.html` e `404.html` com `script-src 'self'` (bloqueio total de *scripts inline* e vetores clássicos de XSS), `object-src 'none'`, `base-uri 'self'` e lista branca estrita de origens (`discord.com`, `*.discordapp.com`, `fonts.googleapis.com`, `fonts.gstatic.com`).
  - Aplicada `<meta name="referrer" content="strict-origin-when-cross-origin">`.
  - *Nota técnica sobre GitHub Pages*: Cabeçalhos exclusivos de resposta HTTP como `frame-ancestors` são gerenciados pelo servidor CDN do GitHub Pages.
- **Prevenção contra XSS em DOM**: Nenhuma resposta externa da API do Discord é injetada via `innerHTML`; todos os nomes de servidor, canais, usuários e jogos são renderizados exclusivamente via `textContent`, e todas as URLs externas (`instant_invite` e `avatar_url`) passam por validação estrita de protocolo `https:` e domínio oficial (`isSafeDiscordInvite` / `isSafeDiscordImage`).
- **Segredos e controle de versão**: Zero chaves privadas no código; arquivo `.gitignore` configurado para bloquear `.env`, chaves `.pem`/`.key` e arquivos temporários. No GitHub Pages, o diretório `.git` nunca é exposto publicamente no artefato servido.
- **Cadeia de suprimentos (Supply Chain)**: Zero dependências `npm` de execução — 100% HTML5, CSS3 e JavaScript Vanilla auditável no próprio repositório.

---

## 3. Privacidade e LGPD (Lei nº 13.709/2018)
- **Minimização e Base Legal**: O site não coleta nomes, e-mails, CPFs, formulários nem cookies próprios de rastreamento/marketing (dispensando banner de bloqueio prévio de *analytics*/pixels inexistentes).
- **Armazenamento Local Funcional**: Uso restrito de `localStorage` no próprio dispositivo do visitante para preferência visual de tema (`olimpo-domain`) e estado simbólico dos decretos (`olimpo-oath`), com botão **"Limpar preferências locais"** disponível em 1 clique no modal de Privacidade.
- **Transparência, Terceiros e Canal do Titular**: Modal **Privacidade & LGPD** disponível no rodapé mapeando claramente GitHub Pages (hospedagem estática nos EUA), Google Fonts e Discord Widget Oficial, indicando a Administração do servidor oficial como canal direto de contato.
- **Plano de Resposta a Incidentes**: Como o site não armazena banco de dados pessoais próprios, o principal vetor de incidente seria comprometimento da conta GitHub/Discord. Em caso de alteração indevida: (1) revogar sessões/tokens e restaurar commit íntegro via `git revert`/`git push`; (2) acionar MFA nas contas administrativas; (3) caso haja risco ou dano relevante a titulares em sistemas vinculados, registrar a ocorrência (mínimo de 5 anos) e comunicar conforme prazos da ANPD.

---

## 4. Outras Obrigações Legais
- **ECA Digital (Lei nº 15.211/2025)**: A página e a comunidade não ofertam produtos/conteúdos proibidos a menores de 18 anos e observam a classificação etária mínima e os mecanismos oficiais da plataforma Discord, conforme explícito nos **Termos de Uso**.
- **Termos de Uso e Direitos Autorais**: Publicados no rodapé (**Termos de Uso**), incluindo créditos das fontes sob licença aberta *SIL Open Font License 1.1* (`Cinzel`, `Cinzel Decorative` e `Plus Jakarta Sans`) e artes próprias da comunidade.
- **E-commerce (CDC / Decreto 7.962) e Guarda Empresarial de Logs de Aplicação**: *Não aplicável* (comunidade recreativa gratuita, sem atividade comercial/venda).

---

## 5. Acessibilidade na Prática (ABNT NBR 17225:2025 / WCAG 2.2)
- **Skip Link (`WCAG 2.4.1`)**: Link `"Pular para o conteúdo principal"` como primeiro elemento focável da página (`#conteudo-principal`).
- **Navegação Completa por Teclado e Foco Visível (`WCAG 2.1.1 / 2.4.7`)**: `:focus-visible` dourado de alto contraste em todos os links, botões e cards interativos; modais (`#blessing-modal` e `#legal-modal`) contam com retenção de foco (`Tab` / `Shift+Tab`), fechamento por `Esc` e devolução automática de foco ao botão de origem.
- **Semântica e Leitores de Tela (`WCAG 4.1.2`)**: `role="dialog"`, `aria-modal="true"`, `aria-expanded` no menu mobile, `role="button"` + `aria-pressed` nos cards do Panteão, Ascensão e Decretos, além de `role="status" aria-live="polite"` no *toast*.
- **Textos Alternativos e Movimento Reduzido**: `alt` descritivo em todas as imagens, `aria-hidden="true"` nos elementos puramente decorativos e suporte integral a `prefers-reduced-motion: reduce` (desativando canvas de partículas/flashes e animações longas).
- **Contraste (`WCAG 1.4.3`)**: Token `--text-muted` calibrado para `#aca79e` (contraste `> 6.2:1` sobre os fundos escuros do site).

---

## 6. Desempenho (Core Web Vitals), Compatibilidade e SEO
- **LCP (< 2,5 s)**: Imagem principal do Hero com `fetchpriority="high"` e `decoding="async"`, CSS enxuto sem frameworks bloqueantes e `iframe` do Discord adiado com `loading="lazy"`.
- **CLS (< 0,1)**: Atributos `width` e `height` explícitos nas imagens do Hero, rodapé e avatares dinâmicos.
- **INP (< 200 ms)**: *Listeners* de rolagem/mouse marcados como `{ passive: true }` e partículas reduzidas automaticamente em dispositivos móveis.
- **Arquivos de SEO**: `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph `1200×630` (`assets/img/og-banner.jpg`), `404.html` personalizada (com `noindex`), `robots.txt` e `sitemap.xml` configurados na raiz (sem `noindex` na página principal).

---

## 7. Operação, Backup e Plano de Rollback
- **Backup**: Código-fonte completo versionado localmente e espelhado no repositório Git remoto (`olimpodc/olimpodc.github.io`).
- **Rollback imediato**:
  - *Reversão apenas do módulo visual de partículas*: comentar `<script defer src="js/ambient-sprites.js"></script>` em `index.html`.
  - *Reversão completa de versão publicada*: executar `git revert HEAD` e `git push origin main` (publicação automática no GitHub Pages em ~1 minuto).
