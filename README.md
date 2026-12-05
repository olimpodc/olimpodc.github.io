# Monte Olimpo ⚡ — Site Oficial

Site estático oficial do servidor **Monte Olimpo ⚡** no Discord, construído em **HTML5 + CSS3 + JavaScript Vanilla** (sem necessidade de build, compatível tanto direto via `file://` quanto no **GitHub Pages**).

## Estrutura do Projeto

- `index.html` — Página principal com Hero, Panteão & Ascensão, Decretos do Monte Olimpo, Arena Ao Vivo e modais de Bênção e Privacidade/Termos.
- `404.html`, `robots.txt` e `sitemap.xml` — Página de erro personalizada e arquivos técnicos de indexação SEO.
- `css/` — Estilos modulares (`tokens.css`, `base.css`, `components.css`, `sections.css`, `animations.css`) com alternância de tema Zeus ⚡ / Hades 🔱.
- `js/` — Lógica modular no namespace `window.Olimpo` (`lore-data.js`, `discord-api.js`, `effects.js`, `ambient-sprites.js`, `main.js`).
- `assets/` — Brasões Zeus e Hades (`img/brasao-zeus.jpg`, `img/brasao-hades.jpg`), banner social Open Graph (`img/og-banner.jpg` em `1200×630`), favicons e padrão grego (`svg/`).
- `docs/` — Documentação técnica das funcionalidades (`docs/evolucao-site-e-mobile.md`) e relatório pré-publicação (`docs/checklist-publicacao-e-conformidade.md`).
- `.nojekyll` e `.gitignore` — Publicação limpa no GitHub Pages e proteção contra versionamento de arquivos sensíveis/temporários.

## Integrações Discord Configuradas

- **ID do Servidor:** `758513522216534046`
- **API Ao Vivo:** `https://discord.com/api/guilds/758513522216534046/widget.json`
- **Widget Oficial (Dark):** `https://discord.com/widget?id=758513522216534046&theme=dark`
- **Convite Permanente (Fallback):** `https://discord.gg/9cfdjsh7n3`
- **Grupo do WhatsApp:** `https://chat.whatsapp.com/Ez5RgbILWZA9J4gGfzuOxn`

## Como Publicar no GitHub Pages

1. Crie o repositório público **`olimpodc.github.io`** no GitHub (`https://github.com/olimpodc`).
2. Envie todos os arquivos desta pasta (`C:\dev antigravity\Site Discord`) para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: site oficial Monte Olimpo"
   git branch -M main
   git remote add origin https://github.com/olimpodc/olimpodc.github.io.git
   git push -u origin main
   ```
3. No repositório do GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
5. Escolha a branch **`main`** e a pasta **`/ (root)`**, depois clique em **Save**.
6. Aguarde ~1 minuto e seu site estará no ar em `https://olimpodc.github.io/`.
