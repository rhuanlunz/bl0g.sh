# Arquitetura e estado atual

O Hugo 0.147.9 gera as páginas iniciais, a seção posts, as publicações, o perfil,
a página 404, RSS e sitemap. Goldmark renderiza Markdown e Chroma colore código.
O template de listagem fornece os posts ao navegador para busca e filtro locais.
Os comandos de entrada registram a primeira visita em sessionStorage e respeitam
a preferência por movimento reduzido.

O tema reutilizável está em `themes/bl0g-terminal/`. O checkout atual integra
o tema, a configuração e o conteúdo do blog. A extração do tema para um
repositório independente exige que o destino seja provisionado. O código Flask
foi removido do checkout e existe no histórico anterior.

O perfil usa a arte ASCII do V17 até que o blog forneça um GIF local. O tema
inclui JetBrains Mono e a licença OFL. O protótipo fica em docs e o Hugo publica
somente public/.
