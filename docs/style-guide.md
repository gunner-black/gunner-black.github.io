# Style Guide

## Cores

| Token | Hex | Uso |
|-------|-----|-----|
| `--(name)` | `#(cor)` | model |

## Tipografia

| Elemento | Fonte | Tamanho | Peso | Line-height |
|----------|-------|---------|------|-------------|
| type (location) | (name) | Ypx | x | x.x |

## Espaçamento

| Contexto | Valor |
|----------|-------|
| what (location) | Ypx |

## Regras

- Nunca usar `#000000` puro para texto.
- 1 cor de acento por página (sempre `--accent`).
- Bordas arredondadas: 6px (cards), 9999px (tags/pills).
- Sombras: nenhuma. Usar borda `1px solid var(--border)` quando precisar separar.
- Hover em links: `text-decoration: underline; text-underline-offset: 3px;`
- Transições: `200ms ease` (nada mais longo).