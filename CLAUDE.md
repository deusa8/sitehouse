# CLAUDE.md — Projeto Site Sitehouse

> Este arquivo define o contexto e as regras do projeto. Siga-o em todas as sessões.
> A copy de cada página está em `copy/`. Construa a partir dela.

## Sobre o projeto

Site institucional/comercial da **Sitehouse**, empresa de web com mais de 20 anos
de mercado. Reposicionamento: de "agência que faz site" para **parceiro de
presença digital ponta a ponta** — atrair (Google Ads + SEO/GEO), converter
(sites/landing pages) e atender (chatbot IA + hospedagem gerenciada).

**Carros-chefe:** Google Ads e Hospedagem gerenciada (dar destaque a ambos).
**Voz:** institucional, primeira pessoa do plural ("nós").
**Força central:** longevidade — 20+ anos, 250+ clientes, alguns desde 2006.
Combinar solidez (tempo de mercado) com modernidade (IA, GEO).

## Stack e arquitetura

- **HTML estático.** Sem WordPress, sem framework, sem build complexo.
- **CSS externo único** (`styles.css`), compartilhado por todas as páginas.
- **NÃO usar CSS inline** nos HTMLs (exceto blocos JSON-LD no `<head>`).
- Variáveis de design em `:root` no topo do `styles.css` (ver paleta abaixo).
- JavaScript mínimo e simples (menu mobile, chatbot). Sem dependências pesadas.
- Conteúdo server-side / presente no HTML — nunca esconder texto atrás de JS.

### Páginas
```
index.html                  → home
gestao-google-ads.html      → carro-chefe
hospedagem-gerenciada.html  → carro-chefe
criacao-de-sites.html
chatbots-e-ia.html
conteudo-e-geo.html
portfolio.html
contato.html
politica-de-privacidade.html
```

## Paleta de cores (oficial Sitehouse)

```css
:root{
  /* Acento da marca (degradê do logo: roxo → magenta) */
  --accent-1:#8A2BE2;   /* roxo / blueviolet */
  --accent-2:#E038B9;   /* pink / magenta */
  --grad:linear-gradient(135deg,#8A2BE2,#E038B9);

  /* Texto (escala, não preto puro) */
  --ink:#1a1a1a;        /* texto principal */
  --ink-2:#333333;      /* texto secundário */
  --ink-soft:#6b6b6b;   /* apoio / discreto */

  /* Base neutra (design "Paper") */
  --paper:#f7f5f3;      /* fundo principal */
  --paper-2:#ece9e5;    /* fundo de seção alternada */
  --card:#ffffff;       /* fundo de cards */
  --line:#e3dfd9;       /* bordas / divisores */

  /* Tokens */
  --radius:16px;
  --shadow:0 10px 40px rgba(26,23,32,.12);
  --maxw:1240px;
}
```

**Regra de uso da cor (importante):**
- Base **neutra dominante** (papel + texto grafite) = ar profissional e sólido.
- Acento roxo/magenta **só em pontos**: botões, links, CTAs, ícones-chave,
  pequenos destaques de texto. Nunca como fundo dominante.
- O degradê é a assinatura visual — usar em botões primários, no símbolo do
  logo e em detalhes, com parcimônia.

## Tipografia — design system "Paper"

- **Display/títulos:** Poppins, peso 700, UPPERCASE, letter-spacing leve.
- **Corpo:** Poppins, pesos 400. Texto base em Light sobre papel.
- Importar do Google Fonts.

## Padrões de GEO (Generative Engine Optimization)

Aplicar em TODAS as páginas:
- Um único `<h1>` por página.
- Hierarquia de headings sem pular níveis (h1 → h2 → h3).
- **Cada seção abre com a resposta direta** em 1-2 frases, depois o contexto.
- **FAQ ao final de cada página** em formato pergunta-resposta (a copy já traz).
- **JSON-LD no `<head>`:** `Organization` (em todas), `Service` (nas páginas de
  serviço), `FAQPage` (onde houver FAQ).
- Links internos presentes no HTML (não só no menu via JS), para crawlers de IA.
- Criar `robots.txt` liberando: GPTBot, ClaudeBot, PerplexityBot,
  Google-Extended, CCBot, e crawlers tradicionais.
- Criar `llms.txt` na raiz descrevendo a empresa e a estrutura do site.

## Menu (header)

Itens, com os carros-chefe em evidência:
```
Home | Google Ads | Hospedagem | Mais serviços ▾ | Portfólio | Contato   [Falar no WhatsApp]
```
"Mais serviços" abre: Criação de Sites, Inteligência Artificial, SEO & GEO.
- Botão "Falar no WhatsApp" destacado (degradê), separado da navegação.
- Header sticky com leve blur sobre o papel.
- Garantir que os links das páginas de serviço existam no HTML mesmo dentro do
  dropdown (não só no hover via JS) — por causa do GEO.

## Chatbot (componente)

- Botão **flutuante** fixo no canto inferior direito (lógica do botão de
  WhatsApp): sempre visível, abre painel de conversa no próprio site.
- **Decisão:** chatbot flutuante como protagonista; WhatsApp fica no menu e é
  oferecido dentro da conversa quando fizer sentido.
- Dois papéis: (1) captação de lead — qualifica e coleta nome/telefone/dúvida;
  (2) suporte tipo FAQ inteligente.
- **REGRA DE SEGURANÇA:** o bot NUNCA acessa contas, senhas ou dados de
  servidor. Qualquer questão de conta/suporte sensível → encaminha para humano
  e capta o contato. Deixar isso explícito no comportamento do bot.
- Aviso de consentimento + link para a Política de Privacidade no rodapé do chat.
- No site real, o bot usa a **Claude API** via endpoint intermediário (no
  servidor cPanel ou serverless) — NUNCA expor a chave da API no front-end
  estático. Modelos: Haiku para volume, Sonnet para respostas mais elaboradas.
- Referência de visual e fluxo: `referencia/sitehouse-demo-chatbot.html`.

## Imagens

- Plano completo em `copy/sitehouse-plano-imagens.md`.
- Pouca IA: só fundos abstratos (tons neutros/papel + acento da marca) e uma
  imagem de datacenter para hospedagem. Resto = material real (portfólio, logos)
  + ícones de biblioteca + fundos em CSS.
- SEM fotos de equipe/pessoas (decisão tomada).
- Otimizar tudo para WebP antes de publicar.

## Estilo de trabalho (importante)

- Seguir o skill `karpathy-coding-guidelines`: código mínimo, claro, sem
  inventar o que não foi pedido, sem complexidade desnecessária.
- **Uma página/tarefa por vez.** Construir, revisar com a Léia, depois seguir.
- Começar pela ordem: `styles.css` → `index.html` (home) → páginas de serviço
  (Ads e Hospedagem primeiro) → demais → portfólio/contato → política →
  robots.txt/llms.txt → chatbot.
- Léia trabalha passo a passo, revisando cada etapa. Não despejar tudo de uma vez.

## Pendências de conteúdo (preencher quando a Léia definir)

- Preço/modelo de gestão de Google Ads e verba mínima de mídia.
- Preço/faixa de criação de sites e prazo médio.
- Manter unidades físicas (SP / São José do Rio Pardo) ou atuar 100% remoto.
- Case do Tratormat (entra em /gestao-google-ads e na home após o diagnóstico
  de conversão da campanha).
- Dados cadastrais para a política: razão social, CNPJ, endereço, e-mail.
- Logo em SVG/PNG (versão sobre fundo claro e versão clara para rodapé escuro).
- Atualizar contatos (remover Skype do site antigo).
```
