# Configuração e conteúdo

Em hugo.toml, defina `baseURL`, `languageCode`, `title`, `params.description`
e `params.subtitle`. Inclua o subcaminho do repositório no baseURL quando publicar
como projeto no GitHub Pages.

Em `params.profile`, configure `user`, `host`, `shell`, `interests`, `status`
e o link opcional `catSource`. Para exibir um GIF, coloque-o em
`static/images/cat.gif` e defina `catGif = 'images/cat.gif'`. Edite
`content/whoami.md` para ajustar o texto do perfil.

Para acrescentar linhas ao `fetch`, adicione um bloco
`[[params.profile.fields]]` por campo, depois das chaves de `[params.profile]`.
Os campos aparecem na ordem declarada, após os campos padrão do perfil.

```toml
[[params.profile.fields]]
label = 'Sistema'
value = 'Windows 11'

[[params.profile.fields]]
label = 'Editor'
value = 'VS Code'
```

Crie cada artigo em `content/posts/<slug>/index.md`, com `title`,
`description`, `date`, `tags` e `draft` no front matter. Mantenha imagens
relativas no mesmo bundle. Use títulos Markdown de nível 2 e 3 para o sumário.
O build padrão exclui rascunhos. A opção `-D` os inclui para revisão local.

O CI valida o build em pull requests e pushes para main. Após autorizar a
publicação, selecione GitHub Actions como origem do Pages nas configurações do
repositório e defina a variável `PUBLISH_GITHUB_PAGES` como `true`. O workflow
publica o artefato gerado a partir da main.
