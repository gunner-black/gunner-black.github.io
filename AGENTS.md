# AGENTS.md

> **Projeto:** Site pessoal minimalista — Engenharia de Materiais, Nanomateriais, Sustentabilidade, Indústria 4.0.
> **Stack:** Barba.js.

## Estrutura

docs/
├── adr/
└── assets/

public/
└── images/

src/
├── assets/
├──├── css/
├──├── images/
├──├── js/
├── components/
└── page/ 


## Regras

**NEVER**
- Adicionar dependências sem discutir primeiro
- Usar `#000000` para texto (sempre `#1a1a1a`)
- Quebrar o estilo Medium (ver `/docs/style-guide.md`)

**ALWAYS**
- Seguir `/docs/style-guide.md` para cores, tipografia, espaçamento
- Seguir `/docs/content-guide.md` para adicionar conteúdo
- Manter `llms.txt` atualizado quando adicionar/remover páginas
- Testar responsivo (mobile-first) antes de commit
- Commit message: `tipo(scope): descrição` (conventional commits)

## Contexto

- O site é **estático** — não há backend, banco de dados, ou auth. 
- A galeria de fotos usa lazy loading + lightbox.
- Tom de escrita: direto, confiante, sem jargão (estilo Medium).
- Idioma principal: **pt-BR**.

## Referências

- `/docs/style-guide.md` — tokens de design
- `/docs/content-guide.md` — como adicionar conteúdo
- `/docs/adr/` — ADRs (por que cada escolha foi feita)   