# Guia de estilo

Todos os valores abaixo vêm do `:root` de `src/css/styles.css`. Para mudar a aparência do site, altere as variáveis, não os componentes.

## Cores

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-ink` | `#1f2122` | Texto, bordas, botão preenchido |
| `--color-bg` | `#f5f5f5` | Fundo da página |
| `--color-ink-soft` | 82% ink + bg | Links da Hero, "Voltar ao início" |
| `--color-ink-muted` | 65% ink + bg | Textos de apoio (contraste 4.9:1) |

O footer usa uma linha de divisão com 30% de ink sobre o fundo (decorativa).

## Tipografia

- **Inter** (`--font-sans`): título da Hero (peso 300), subtítulos (400), links, tags, botões e footer.
- **Lora** (`--font-serif`): títulos de seção (700) e textos corridos (400).

| Token | Valor | Uso |
| --- | --- | --- |
| `--fs-display` | `min(6.125rem, 17vw)` | Nome na Hero |
| `--fs-h2` | `1.6875rem` | Títulos de seção (Lora 700) |
| `--fs-h3` | `1.35rem` | Subtítulos dos itens (Inter 400) |
| `--fs-body` | `1rem` | Texto corrido (entrelinha 1.5625) |
| `--fs-small` | `0.8125rem` | Tags, botões, datas |

## Espaçamento e layout

- Escala base de 4px: `--space-1` (0.25rem) a `--space-9` (2.25rem).
- `--space-section` e `--section-pad` controlam o respiro vertical entre seções.
- `--gutter`: margem lateral da página (`clamp(1.5rem, 6vw, 3rem)`).
- `--measure-text` (30.125rem): coluna central de leitura. `--measure-hero` (26rem): largura da legenda e das tags da Hero.
- A partir de **66rem**, Trajetória e Contato ganham uma lateral (`aside`) à esquerda e à direita, respectivamente. A arte da Apresentação ao lado do texto aparece a partir de **60rem**.

## Forma e movimento

- `--radius-pill: 999px` (tags e botões), `--line: 1px` (linhas e bordas). Sem sombras.
- `--ease-out` e `--dur-reveal` definem a entrada. Elementos com `data-reveal` (Hero) e `data-inview` (demais seções) aparecem com fade e leve subida. Tudo é desligado com `prefers-reduced-motion`.

## Componentes

- **Tag** (`.tag`): pílula com borda de 1px, 13px, caixa alta. Não interativa.
- **Botão** (`.btn`): pílula de 32px, inverte as cores no hover e no foco. `.btn--solid` é a versão preenchida.
- **Item com linha** (`.trajetoria__item`, `.doc__item`): título, texto e linha de 1px abaixo.
- **Lateral** (`aside`): título curto em Lora 700 e texto em `--color-ink-muted`.
- **Grade de ícones** (`.tech__list`): colunas de 45px distribuídas na largura da coluna.
- **Footer** (`.footer`): linha de divisão em largura total, texto e links legais.
- **Aviso de cookies** (`.consent`): cartão de 23rem no canto inferior esquerdo, com Aceitar e Recusar do mesmo tamanho.

## Acessibilidade

- Contraste AA em todos os textos. Foco visível com contorno de 2px.
- Ícones decorativos têm `aria-hidden`; ícones de tecnologia têm `alt` com o nome da ferramenta.
