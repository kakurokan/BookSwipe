# Tailwind: cheat sheet

Classes usadas no BookSwipe, por secção. As cores vêm do `@theme` em `frontend/src/index.css`.

**Escala dos espaços:** 1 = 4 px. Por isso `gap-4` são 16 px e `px-3` são 12 px.

## Cores

O prefixo diz onde a cor se aplica: `bg-` (fundo), `text-` (letra), `border-` (contorno). Qualquer cor funciona com qualquer prefixo.

| Código | O que faz |
|---|---|
| `text-primary` | Letra na cor principal (quase preto) |
| `text-primary-soft` | Letra secundária, mais clara |
| `text-white` | Letra branca, por exemplo no botão principal |
| `text-red-700` | Letra vermelha, para erros (provisório: falta cor no Figma) |
| `bg-primary` | Fundo quase preto: painel lateral do login e registo em PC |
| `bg-background` | Fundo da página |
| `bg-surface` | Fundo branco: cartões, inputs, barra lateral |
| `bg-surface-soft` | Fundo lilás claro: botões de ícone, avatares |
| `bg-overlay` | Camada semitransparente por trás das janelas |
| `bg-accent` | Fundo de destaque: botão principal, item ativo |
| `bg-accent-soft` | Fundo lilás: hover, separador ativo |
| `border-border` | Cor dos contornos (precisa também de `border`) |
| `accent-accent-soft` | Cor de uma checkbox marcada (`accent-` + nome da cor) |

## Texto

| Código | O que faz |
|---|---|
| `text-xs` | Tamanho 12 px |
| `text-[13px]` | Tamanho com um valor à escolha |
| `text-sm` | Tamanho 14 px |
| `text-base` | Tamanho 16 px (o normal) |
| `text-lg` | Tamanho 18 px |
| `text-xl` | Tamanho 20 px |
| `text-2xl` | Tamanho 24 px |
| `text-3xl` | Tamanho 30 px |
| `leading-tight` | Menos altura entre linhas (1,25 × o tamanho da letra) |
| `leading-relaxed` | Mais altura entre linhas (1,625 × o tamanho da letra) |
| `tracking-tight` | Letras um pouco mais juntas |
| `underline` | Texto sublinhado |
| `text-center` | Centra o texto dentro do elemento |
| `font-normal` | Peso normal (400) |
| `font-semibold` | Seminegrito (600) |
| `font-bold` | Negrito (700) |

## Listas

O Tailwind tira os pontos das listas (`<ul>`). Para os teres de volta, usa estas classes no `<ul>`.

| Código | O que faz |
|---|---|
| `list-disc` | Mostra um ponto antes de cada item |
| `list-inside` | Põe o ponto dentro da largura da lista |
| `space-y-3` | Espaço de 12 px entre os itens, sem precisar de `flex` |

## Espaçamento

`m` = margem (fora do elemento), `p` = padding (dentro do elemento), `x` = esquerda e direita, `y` = cima e baixo, `t` = só em cima.

| Código | O que faz |
|---|---|
| `mx-auto` | Centra o elemento na horizontal (precisa de uma largura limitada) |
| `mt-auto` | Num `flex-col`, empurra o elemento para o fundo |
| `mt-1` | Margem em cima de 4 px (`mt-6` 24 px, `mt-10` 40 px, `mt-12` 48 px) |
| `px-6` | Padding à esquerda e à direita de 24 px |
| `py-14` | Padding em cima e em baixo de 56 px |
| `pr-11` | Padding só à direita de 44 px |
| `px-3` | Padding à esquerda e à direita de 12 px |
| `py-2.5` | Padding em cima e em baixo de 10 px |
| `py-3` | Padding em cima e em baixo de 12 px |
| `gap-1` | Espaço de 4 px entre os filhos (com `flex` ou `grid`) |
| `gap-1.5` | Espaço de 6 px entre os filhos |
| `gap-2` | Espaço de 8 px entre os filhos |
| `gap-2.5` | Espaço de 10 px entre os filhos |
| `gap-3` | Espaço de 12 px entre os filhos |
| `gap-4` | Espaço de 16 px entre os filhos |
| `gap-10` | Espaço de 40 px entre os filhos |

## Tamanho no ecrã

| Código | O que faz |
|---|---|
| `w-full` | Ocupa toda a largura disponível |
| `max-w-sm` | Largura máxima de 384 px |
| `max-w-100` | Largura máxima de 400 px |
| `max-w-md` | Largura máxima de 448 px |
| `max-w-lg` | Largura máxima de 512 px |
| `max-w-xl` | Largura máxima de 576 px |
| `w-120` | Largura fixa de 480 px |
| `h-px` | Altura de 1 px, para desenhar uma linha |
| `min-h-svh` | Altura mínima igual à do ecrã |
| `size-1.5` | Largura e altura de 6 px, com `rounded-full` faz um ponto |
| `size-4.5` | Largura e altura de 18 px (ícones no Figma) |
| `h-10` | Altura de 40 px (inputs no mobile) |
| `h-11` | Altura de 44 px (inputs no PC) |
| `h-12` | Altura de 48 px |
| `max-w-[420px]` | Largura máxima com um valor à escolha |

## Layout e alinhamento

| Código | O que faz |
|---|---|
| `flex` | Põe os filhos lado a lado |
| `flex-col` | Com `flex`, põe os filhos uns por baixo dos outros |
| `justify-between` | Afasta os filhos para as pontas, na direção do flex |
| `justify-center` | Centra os filhos na direção do flex |
| `items-center` | Centra os filhos na direção contrária à do flex |
| `hidden` | Esconde o elemento, que deixa de ocupar espaço |
| `shrink-0` | O filho não encolhe quando falta espaço no `flex` |
| `flex-1` | O filho cresce e ocupa o espaço livre do `flex` |
| `grid` | Organiza os filhos em grelha |
| `grid-cols-[240px_1fr]` | Duas colunas: uma de 240 px e outra com o resto |

## Posição

| Código | O que faz |
|---|---|
| `relative` | Serve de referência para os filhos `absolute` |
| `absolute` | Sai do fluxo e posiciona-se dentro do pai `relative` |
| `inset-y-0` | Encosta em cima e em baixo: fica com a altura do pai |
| `right-0` | Encosta à direita |

## Contornos

Um contorno junta três coisas: espessura (`border`), cor (`border-border`) e cantos (`rounded-xl`).

| Código | O que faz |
|---|---|
| `border` | Contorno de 1 px nos quatro lados (sem ele, a cor não aparece) |
| `border-2` | Contorno de 2 px |
| `border-b` | Contorno só em baixo (`border-t` cima, `border-l` esquerda, `border-r` direita) |
| `border-dashed` | Contorno tracejado |
| `rounded-sm` | Cantos arredondados de 4 px |
| `rounded-lg` | Cantos arredondados de 8 px |
| `rounded-xl` | Cantos arredondados de 12 px |
| `rounded-full` | Totalmente redondo: círculos e cápsulas |
| `rounded-t-xl` | Arredonda só os cantos de cima |
| `ring-1` | Anel de 1 px à volta do elemento, sem ocupar espaço |
| `ring-2` | Anel de 2 px à volta do elemento, sem ocupar espaço |
| `ring-accent-soft` | Cor do anel (precisa também de `ring-2`) |
| `outline-none` | Tira o contorno de foco do browser (define outro com `focus:`) |

## PC e mobile

Sem prefixo, a classe vale em todos os ecrãs. Com prefixo, vale dessa largura **para cima**.

| Código | O que faz |
|---|---|
| `lg:` | A partir de 1024 px, por exemplo `lg:grid` |
| `xl:` | A partir de 1280 px |

## Estados

| Código | O que faz |
|---|---|
| `focus:` | Só quando o elemento está focado, por exemplo `focus:border-accent` |
| `disabled:` | Só quando o elemento tem `disabled`, por exemplo um botão durante um pedido |
| `disabled:opacity-50` | Fica meio transparente quando está desativado |
| `disabled:cursor-not-allowed` | Mostra o cursor de proibido quando está desativado |
| `hover:` | Só quando o rato está por cima, por exemplo `hover:border-accent` |

## Combinações úteis

| Código | O que faz |
|---|---|
| `absolute inset-y-0 right-0` | Botão dentro do input, à direita (o pai tem `relative`) |
| `flex flex-col justify-between` | Primeiro filho em cima, último encostado ao fundo |
| `hidden lg:flex` | Só aparece em PC (a partir de 1024 px) |
| `mx-auto w-full max-w-md` | Coluna centrada que encolhe no telemóvel |
| `flex min-h-svh items-center justify-center` | No elemento pai: centra o filho no meio do ecrã |
| `flex items-center justify-between` | Título à esquerda e texto à direita, na mesma linha |
| `h-px flex-1 bg-border` | Linha horizontal que ocupa o espaço livre (separador "ou") |
| `flex items-center justify-center gap-2` | Botão com ícone e texto centrados |
| `flex flex-col gap-1` | Label por cima do input, com um pequeno espaço |
| `border border-border focus:border-accent` | Contorno que muda de cor ao focar |
| `outline-none focus:border-accent focus:ring-1 focus:ring-accent` | Foco dos inputs no Figma: 2 px na cor de destaque |
