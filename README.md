# Kauã Sales — site pessoal

Site estático e responsivo de Kauã Sales, estudante de Engenharia de Materiais na UFCA. Apresenta a trajetória científica, as ferramentas de computação científica e os projetos em Materials Informatics, P&D e desenvolvimento sustentável.

**Site:** https://gunner-black.github.io/

## Stack

- HTML5, CSS3 e JavaScript puros (vanilla), sem framework e sem etapa de build.
- Fontes: Inter e Lora (Google Fonts).
- Hospedagem: GitHub Pages, publicado por GitHub Actions.
- Métricas: Google Analytics 4 com Consent Mode v2 e aviso de cookies.

## Estrutura

```
.
├── .github/workflows/deploy.yml   Publicação no GitHub Pages
├── docs/                          Guia de estilo, roadmap e changelog
├── public/                        robots.txt, sitemap.xml e llms.txt (vão para a raiz do site)
└── src/                           Código do site (vai para a raiz do site)
    ├── index.html                 Página principal (pt-BR)
    ├── privacidade.html
    ├── cookies.html
    ├── termos.html
    ├── css/styles.css             Tokens de design e estilos
    ├── js/                        main, spectrum, analytics, consent
    └── assets/icons/              Ícones da seção Tecnologias
```

No deploy, o conteúdo de `src/` e de `public/` é copiado para a raiz do site. Por isso `robots.txt` fica acessível em `/robots.txt`, e não em `/public/robots.txt`.

## Rodar localmente

Não há dependências. Sirva a pasta com qualquer servidor estático, por exemplo:

```bash
cd src
python3 -m http.server 8000
```

Abra http://localhost:8000. Para testar também `robots.txt` e `sitemap.xml`, copie `public/` para dentro de `src/` temporariamente (não versione essa cópia).

## Publicar

1. Em **Settings → Pages**, escolha **Source: GitHub Actions**.
2. Faça push na branch `main`. O workflow `Deploy` monta o site e publica.

## Estilo

Todas as cores, fontes, tamanhos e espaçamentos ficam como variáveis CSS no `:root` de `src/css/styles.css`. Veja [`docs/style-guide.md`](docs/style-guide.md).

## Privacidade e métricas

O Google Analytics só grava cookies depois que o visitante aceita o aviso de cookies. A escolha fica salva no navegador por 12 meses e pode ser alterada na página de Cookies.

## Licença

O código-fonte usa a licença MIT (veja [`LICENSE`](LICENSE)). Os textos e a identidade do site são de Kauã Sales, e os nomes e logotipos de tecnologias exibidos pertencem aos seus respectivos titulares.
