# gunner-black.github.io
Desenvolvimento de página pessoal, para portfólio, e currículo acadêmico e profissional. Com HTML semântico, CSS vanila com arquitetura de camadas, transições SPA via barba.js. Sem framework, e sem build step.

[![MIT](https://img.shields.io/badge/license-MIT-4ec9b0.svg)](LICENSE)
[![barba.js](https://img.shields.io/badge/barba.js-2.x-ff6b35.svg)](https://github.com/barbajs/barba.js)

## Overview
Site pessoal focado em performance e SEO técnico. Transições de páginas sem recarregar o DOM — por meio da biblioteca de JavaScript "barba.js", que preserva seu estado e animação entre visualizações.

- Estrutura em HTML semântico: Dado por acessibilidade e SEO.
- Estilo em CSS vanila, com multi camadas: Entregando zero dependência externa e controle total de estilização e comportamento.
- Interação entre JS vanila e a biblioteca "barba.js": Com SPA feel sem bundler.
- SEO, com Schema.org e llms.txt: Oferecendo visibilidade em busca além dos mecanismo de pesquisa tradicionais, em conformidade com as novas tecnologias de agente de IA.

## Estrutura
/
├── index.html
├── AGENTS.md
├── LICENSE
├── README.md
├── .gitignore
│
├── docs/
│   ├── adr/
│   ├── assets/
│   ├── idea/
│   ├── changelog.md
│   ├── content-guide.md
│   ├── roadmap.md
│   └── style.guide.md
│
├── public/
│   ├── images/
│   ├── llms.txt
│   ├── robots.txt
│   └── sitemap.xml
│
└── src/
    ├── assets/
    |   ├── css/
    |   |   ├── main.css
    |   |   ├── variables.css
    |   |   ├── responsive.css
    |   |   ├── utilities.css
    |   |   ├── components.css
    |   |   ├── img.css
    |   |   ├── txt.css
    |   |   └── animation.css
    |   └── js/
    |       ├── libs/
    |       ├── main.js
    |       ├── barba.js
    |       └── animation.js
    ├── components/
    └── page/
            ├── unlist/
            ├── terms-of-use.html
            ├── privacy.html
            └── cookies.html

### CSS convensões
- main.css: centralização de estilização.
- variables.css: folha de variáveis de estilo.
- responsive.css: dinamica de comportamente em relação a porta de visualização.
- utilities.css: classes atômicas de uma propiedade.
- components.css: estilização de blocos.
- img.css: comportamendo de arquivos visuais.
- txt.css: tipografia central.
- animation.css: desenvolvimento de comportamento dinamico.

### SEO
- "HTML" semântico, com uso de tags de estrutura. 
- "JSON-LD" com base objetivo e formulação da página, usando-se de artefato os tipos "Person" e "Head".
- Entrega de índice, com "llms.txt", para agentes de IA, com lincamento, tags de importância e blockquote.
- "Meta description" única por página, e uso de "org:(...)" e "twitter:(...)".

## Documentação
- "AGENTS.md" emite decisões e contexto para agentes de IA operarem sobre o projeto. 
- O "adr/" indica decisões de arquitetura.
- "changelog.md" para histórico de mudanças.
- Tipo "(name)-guide", abordam tutoriais para criação, e estilização de componentes ou funções.
- "roadmap.md", define as rotas e decisões tomadas de acordo com etapa do projeto. 


This project is licensed under the [MIT License](LICENSE).

---
```markdown
#### [Kauã Sales]
> Materials engineer in training at the Federal University of Cariri (UFCA).

- [Presentation](https://github.com/gunner-black/gunner-black)
- [Site](https://github.com/gunner-black/gunner-black.github.io)
- [GitHub](https://github.com/gunner-black)
- [Lattes](http://lattes.cnpq.br/9947652074551169)

```