---
title: "Post de teste"
description: "Catálogo visual de títulos, listas, tabelas, código e outras sintaxes Markdown."
date: 2026-12-03
tags: ["teste", "markdown"]
draft: true
---

## Tipografia e parágrafos

Um parágrafo com *itálico*, **negrito**, ***negrito e itálico***, ~~riscado~~ e `código inline`. A sintaxe com sublinhados também funciona: _itálico_ e __negrito__.

Texto em outra linha do arquivo
com quebra suave, dentro do mesmo parágrafo.

Quebra forçada com barra invertida.\
Esta frase começa na linha seguinte.

Caracteres escapados: \*asteriscos\*, \[colchetes\] e \# cerquilha. Entidades HTML: &copy; e &mdash;.

## Hierarquia de títulos

### Título de nível 3

#### Título de nível 4

##### Título de nível 5

###### Título de nível 6

Título de nível 2 com sintaxe Setext
-----------------------------------

# Título de nível 1 (amostra)

---

## Listas

- Item simples
- Item com sublista
  - Primeiro subitem
  - Segundo subitem
- Item com um segundo parágrafo

  Este parágrafo ainda pertence ao mesmo item.

3. Lista numerada que começa em três
4. Segundo item dessa lista
   1. Sublista ordenada
   2. Outro subitem

- [x] Tarefa concluída
- [ ] Tarefa pendente

Markdown
: Sintaxe de texto usada nos artigos.

Goldmark
: Renderizador Markdown utilizado pelo Hugo.

## Citações

> Uma citação com **ênfase** e `código inline`.
>
> Segundo parágrafo da mesma citação.
>
> > Citação aninhada.

## Links, imagens e notas

- Link inline com título: [Documentação do Hugo](https://gohugo.io/documentation/ "Documentação do Hugo")
- [Link por referência][goldmark]
- [Link interno para a seção de código](#blocos-de-código)
- Autolink explícito: <https://gohugo.io/>
- URL convertida automaticamente: https://example.com/
- Link de e-mail: <teste@example.com>

![Ícone do bl0g.sh com um prompt de terminal](../../images/favicon.svg "Ícone do blog")

Uma frase com nota de rodapé.[^nota]

[^nota]: Nota de rodapé com *ênfase* e link de retorno ao texto.
[goldmark]: https://github.com/yuin/goldmark "Projeto Goldmark"

## Tabela com alinhamento

| À esquerda | Centralizado | À direita |
| :--- | :---: | ---: |
| Texto simples | **Destaque** | 42 |
| `inline` | ~~Riscado~~ | 1.024 |
| Uma barra vertical escapada \| nesta célula | *Itálico* | 0 |

## Blocos de código

### Bloco com linguagem

```bash
# Exemplo para testar a coloração e o botão de cópia
printf '%s\n' 'Olá, bl0g.sh!'
```

### Bloco com cercas de til e sem linguagem

~~~
$ exemplo --opcao
Saída de texto simples.
~~~

### Bloco indentado

    Texto literal indentado com quatro espaços.
    **Os asteriscos aparecem no resultado.**

### Código com linha longa

```text
Linha propositalmente longa para conferir se o bloco exibe rolagem horizontal em telas estreitas sem ampliar a página inteira.
```

## Elementos opcionais

A configuração atual omite HTML bruto. O exemplo aparece como código. As expressões matemáticas abaixo aparecem como texto, pois o site não habilita a extensão de matemática.

```html
<details>
<summary>Exemplo com HTML bruto</summary>
Texto dentro de um elemento HTML.
</details>
```

Matemática inline: $E = mc^2$.

$$
\sum_{n=1}^{4} n = 10
$$
