# bl0g.sh

Blog técnico estático com Hugo 0.147.9 e o tema bl0g-terminal, baseado no protótipo V17.

```sh
bash scripts/install-hugo.sh
.tools/hugo server
.tools/hugo --minify --panicOnWarning
```

Use `.tools/hugo server -D` para desenvolver com rascunhos e
`.tools/hugo new content posts/meu-post/index.md` para criar uma publicação.

Consulte o [índice da documentação](docs/README.md) para configuração, publicação e validação.
