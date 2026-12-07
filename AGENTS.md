# AGENTS.md

Instruções para agentes de IA e colaboradores que editam este repositório.

## Projeto

Site pessoal estático de Kauã Sales (https://gunner-black.github.io/), hospedado no GitHub Pages. Idioma principal: português do Brasil (pt-BR).

## Stack e limites

- Somente **HTML5, CSS e JavaScript vanilla**. Não adicionar frameworks, bundlers, bibliotecas, gerenciadores de pacotes nem etapa de build.
- Fontes: **Inter** e **Lora**. Cores: `#1f2122` (texto) e `#f5f5f5` (fundo).
- Tudo que é código do site fica em `src/`. Arquivos que precisam estar na raiz do site (`robots.txt`, `sitemap.xml`, `llms.txt`) ficam em `public/`. Documentação fica em `docs/`.
- Caminhos sempre **relativos** (sem `/` no início), para funcionar na raiz e em subpastas como `en/`.

## Estrutura

```
src/index.html                 Página principal
src/privacidade.html           Política de Privacidade
src/cookies.html               Cookies
src/termos.html                Termos de Uso
src/css/styles.css             Tokens (:root) e estilos por seção
src/js/main.js                 Entrada animada e revelação por rolagem
src/js/spectrum.js             Arte em pontos (canvas) da Apresentação
src/js/analytics.js            Eventos do GA4 (link_click, section_view)
src/js/consent.js              Aviso de cookies + Consent Mode v2
src/assets/icons/              Ícones da seção Tecnologias
public/                        robots.txt, sitemap.xml, llms.txt
```

## Regras de conteúdo

- **Não alterar a copy** (textos) nem a ordem das seções sem autorização explícita do autor. Corrigir erros de digitação só com confirmação.
- Textos em lorem ipsum ou com "(...)" são provisórios e serão substituídos pelo autor.
- Os textos legais (privacidade, cookies, termos) são rascunhos e precisam de revisão jurídica antes de serem tratados como definitivos.

## Regras de estilo

- Não escrever valores soltos no CSS: usar as variáveis do `:root` (`--color-*`, `--font-*`, `--fs-*`, `--space-*`, `--gutter`, `--measure-*`).
- Mobile-first. Layout principal em uma coluna central de `--measure-text` (30.125rem), com laterais (`aside`) a partir de 66rem.
- Linhas finas de 1px na cor do texto separam itens. Sem sombras e sem gradientes. Botões e tags em formato de pílula.
- Respeitar `prefers-reduced-motion`. O conteúdo precisa estar visível sem JavaScript.

## Acessibilidade e SEO

- WCAG AA: contraste mínimo 4.5:1 para texto normal (o cinza de apoio é `--color-ink-muted`), foco visível, `alt` descritivo, rótulos em links e controles.
- Um único `<h1>` por página, hierarquia ordenada de `<h2>` a `<h6>`.
- Cada página mantém `title`, `description`, `canonical`, Open Graph e Twitter Card. A página principal tem JSON-LD `Person`.

## Analytics e consentimento

- ID do GA4: `G-8WZWBKMWRV`, carregado por `gtag.js`.
- O bloco do GA no `<head>` define o Consent Mode v2 como `denied` por padrão e só concede `analytics_storage` se `ks_consent` (localStorage) estiver como `granted` e não tiver expirado (12 meses).
- Não mover os scripts do GA para depois do consentimento: o padrão `denied` precisa ser definido antes de `gtag('config', ...)`.
- Cliques dentro de `.consent` não são enviados como `link_click`.

## Deploy

Push na `main` aciona `.github/workflows/deploy.yml`, que copia `src/` e `public/` para a raiz de `_site/` e publica no GitHub Pages (Source: GitHub Actions).

## Pendências conhecidas

Veja `docs/roadmap.md`. Em resumo: páginas em inglês (`src/en/`), URLs reais dos links com `href="#"`, SVGs oficiais dos ícones e revisão jurídica dos textos legais.

## Antes de concluir uma tarefa

1. Abrir as páginas em 1440px e 390px e conferir que não há rolagem horizontal.
2. Conferir que não há erros no console.
3. Atualizar `docs/changelog.md`.
