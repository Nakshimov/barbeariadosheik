# Barbearia do Sheik

Site institucional de página única inspirado no projeto [Barbearia do Jarbas](https://github.com/Nakshimov/barbeariadojarbas), com identidade visual preto + dourado, referências de arabescos e clima de luxo — sem perder o foco em cortes, barba e atendimento de barbearia.

Abra `index.html` no navegador para visualizar. A publicação é feita automaticamente pelo GitHub Pages via `.github/workflows/deploy-pages.yml`.

**Endereço de publicação:** https://nakshimov.github.io/barbeariadosheik/

## Antes de publicar

Todo o conteúdo abaixo é **ilustrativo** e precisa ser substituído por informações reais:

- **Textos e preços:** a seção de serviços exibe valores de exemplo; confirme serviços e tabela de preços.
- **Contato:** endereço, WhatsApp e horário são exemplos. Edite os textos em `#contato`, o bloco JSON-LD no `<head>` e o link do Google Maps.
- **WhatsApp:** altere `const whatsappNumber = "5511999999999";` no script no fim de `index.html` para o número real com DDI e DDD, somente dígitos.
- **Depoimentos:** os três depoimentos são fictícios e estão identificados como exemplo. Substitua por avaliações reais autorizadas ou remova a seção `#depoimentos`.
- **Fotos:** as imagens vêm do Pexels, com créditos linkados na página. Troque por fotos reais e autorizadas da barbearia quando possível.
- **SEO:** atualize título, descrição, `og:` e o JSON-LD caso o endereço/telefone mudem. Ajuste `sitemap.xml` se a URL de publicação mudar.

## Estrutura

- `index.html` — página completa (HTML, CSS e JS inline)
- `sitemap.xml` e `robots.txt` — arquivos de SEO
- `.github/workflows/deploy-pages.yml` — deploy automático no GitHub Pages

## Mobile

Layout responsivo testado para larguras típicas de celulares (360, 390, 430 px): navegação em menu, seções em coluna única, alvos de toque de pelo menos 44 px, imagens com `loading="lazy"` (exceto a capa) e suporte a `prefers-reduced-motion`.
