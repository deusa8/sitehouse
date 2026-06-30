# Sitehouse — Briefing do Projeto

## Sobre a empresa
- **Nome:** Sitehouse
- **Site:** sitehouse.com.br
- **Fundação:** 2006 (+20 anos de mercado)
- **Clientes ativos:** +250
- **Localização:** Brasil e Portugal (operação cross-border)
- **Proprietária:** Léia

## Posicionamento e voz
- Agência digital premium e confiável — não genérica
- Voz institucional em "nós" (ex: "Nós cuidamos", "Entregamos")
- Longevidade como diferencial central: 20 anos de mercado
- Tom: direto, confiante, sem jargão excessivo
- Público: PMEs brasileiras que precisam de presença digital recorrente

## Serviços (hero services em destaque)
1. **Gestão de Google Ads** — diferencial: faz o anúncio E a landing page (mesma equipe)
2. **Hospedagem Gerenciada** — servidor dedicado Hetzner, suporte direto (não call center)
3. **Criação de Sites** — institucional, landing page, WordPress/Elementor, e-commerce
4. **Chatbots com IA** — FAQ automático, captação de leads, atendimento 24h
5. **SEO & GEO** — SEO clássico + Generative Engine Optimization (ChatGPT, Gemini, Perplexity)

## Infraestrutura real (usar na página de hospedagem)
- Servidor: Hetzner dedicado (Alemanha)
- Painel: cPanel / WHM
- OS: CloudLinux 9
- PHP: 8.1 a 8.4 (selecionável por conta)
- Firewall: CSF + Imunify360
- Email: Exim + Dovecot + DMARC/SPF
- SSL: gerenciado pela Sitehouse (cobrado — não mencionar "grátis" ou "Let's Encrypt")
- Backup: diário com retenção configurável
- DNS: PowerDNS

## Arquitetura do site
```
sitehouse.com.br/          ← HTML estático (não WordPress)
├── index.html
├── gestao-google-ads.html
├── hospedagem-gerenciada.html
├── criacao-de-sites.html
├── chatbots-e-ia.html
├── conteudo-e-geo.html
├── portfolio.html
├── contato.html
├── politica-de-privacidade.html
├── styles.css
├── scripts.js
└── imagens/
    ├── logo-sitehouse.png     ← logo colorida (header)
    └── logo-sh-branco.png     ← logo branca (footer)

blog.sitehouse.com.br/     ← WordPress separado (a criar)
```

## Design system

### Tipografia
- **Fonte única:** DM Sans (Google Fonts) — mesma família do logo
- Inspiração visual: site da Hostinger (hostinger.com)
- Import: `@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap');`
- Hierarquia: 700 títulos, 600 destaques/botões, 400 UI, 300 corpo

### Variáveis CSS (`:root`)
```css
--accent-1: #8A2BE2;           /* roxo principal */
--accent-2: #E038B9;           /* rosa acento */
--grad: linear-gradient(135deg, #8A2BE2, #E038B9);

--ink:      #18181b;           /* texto principal */
--ink-2:    #3f3f46;           /* texto secundário */
--ink-soft: #71717a;           /* texto suave */

--paper:   #ffffff;            /* fundo principal */
--paper-2: #f4f4f5;            /* fundo seções alt */
--card:    #ffffff;            /* fundo cards */
--line:    #e4e4e7;            /* bordas */

--radius: 12px;
--shadow: 0 4px 24px rgba(0,0,0,.07);
--maxw:   1240px;
--font:   'DM Sans', sans-serif;
```

### Hero
- Fundo escuro: `#0e0b18`
- Dois glows radiais: roxo no canto superior direito, rosa no inferior esquerdo
- Dot grid: pontos brancos 28x28px com máscara elíptica
- Partículas subindo: 28 bolinhas geradas via JS (roxo, rosa, branco)
- Texto branco, gradiente nos destaques do H1

### Componentes principais
- `.btn--primary` — gradiente roxo→rosa, shadow colorida
- `.btn--outline` — transparente com borda; dentro do `.hero` precisa de cor branca explícita
- `.section__label` — label roxa uppercase, `.875rem`, acima dos títulos de seção
- `.service-card`, `.benefit`, `.use-case`, `.pillar` — cards com borda `--line`, hover com shadow roxa suave
- `.highlight` — grid 2 colunas, texto + visual, variante `.highlight--flip` para inverter
- `.steps` — etapas com número circular e linha vertical conectora
- `.faq__item` — accordion com `.open` toggleado via JS

## JavaScript (scripts.js)
Arquivo único compartilhado por todas as páginas. Contém:
- Partículas do hero (geradas dinamicamente)
- Menu mobile (toggle `.open` no `#nav`)
- FAQ accordion
- Chatbot tooltip (aparece após 2s, some após 4s)
- Filtros do portfólio (visual, sem filtro real ainda)
- Formulário de contato (submit com alert por enquanto)
- **Scroll reveal:** `IntersectionObserver` — classes `.reveal` + `.is-visible`
- **Contagem de números:** `.hero__proof-num` conta de 0 ao valor ao entrar na viewport

## Efeitos de scroll
- Elementos ganham `.reveal` via JS ao carregar
- `.reveal` → `opacity:0; transform:translateY(28px)`
- `.reveal.is-visible` → `opacity:1; transform:translateY(0)` (transition 0.55s)
- Stagger de 75ms entre filhos de grids
- Respeita `prefers-reduced-motion`

## Pendências do projeto
- [ ] Inserir número real do WhatsApp (substituir `55XXXXXXXXXX`)
- [ ] Adicionar logos (`imagens/logo-sitehouse.png` e `imagens/logo-sh-branco.png`)
- [ ] Screenshots/thumbs dos projetos no portfólio (`imagens/portfolio-*.jpg`)
- [ ] Favicon (`favicon.ico` ou `favicon.png`)
- [ ] Configurar envio real do formulário de contato (PHP mailer ou serviço externo)
- [ ] Implementar filtro real no portfólio (JS por categoria)
- [ ] Criar `blog.sitehouse.com.br` em WordPress (Astra ou GeneratePress, RankMath, Wordfence)
- [ ] Integrar link "Blog" no header de todas as páginas
- [ ] CSS do blog WordPress para parecer com o site estático
- [ ] Chatbot real (PHP proxy + API Anthropic)

## Clientes reais (para o portfólio)
- **Plasfil** — site WordPress/Elementor, galeria de produtos filtráveis, 14 produtos, 4 categorias
- **Tratormat** — landing page com tabs de specs por modelo, campanha Google Ads
- **GrandCard** — site de cartões fidelidade, 5 tipos de cartão, copywriting completo
- **Grupo Flamboyan** — 59 lojas em 4 marcas, localizador com Leaflet.js
- **Bioanálise** — cliente desde 2006, laboratório de análises clínicas
- **My Home Casa Criativa** — e-commerce WooCommerce, Woodmart theme
- **Giramundo Transportes**, **Tratorprima**, **Claudio Peças** — clientes ativos em hospedagem

## Decisões técnicas tomadas
- Site estático (não WordPress) — mais rápido, mais seguro, vitrine técnica
- Blog em subdomínio WordPress separado — Léia só precisa editar blog, não páginas institucionais
- DM Sans em todo o site — mesma família do logo (Poppins no logo, DM Sans no site)
- SSL cobrado — não mencionar "grátis", "Let's Encrypt" ou "sem custo adicional"
- Chatbot não acessa contas ou dados do servidor — apenas FAQ e captação de leads
- Política de privacidade cobre LGPD (Brasil) e RGPD (Portugal/UE)
