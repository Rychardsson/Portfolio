# Portfólio de Rychardsson Souza

Portfólio em português com experiências e projetos de engenharia de dados, IA aplicada, infraestrutura, cloud, backend e integrações. [Acesse a versão publicada no GitHub Pages](https://rychardsson.github.io/Portfolio/).

## Executar localmente

```sh
npm ci
npm run build:css
npx --yes http-server . -p 8080
```

Abra [http://localhost:8080](http://localhost:8080/). Durante a edição, `npm run watch:css` regenera o CSS utilitário. Para verificar a sintaxe do JavaScript, execute `node --check script.js`.

## Arquivos

- `index.html` contém o conteúdo, os metadados de SEO e compartilhamento e o formulário de contato.
- `style.css` concentra os estilos dos dois temas e os layouts responsivos. `tailwind.css` é a saída versionada do Tailwind.
- `script.js` controla a preferência de tema, a navegação responsiva, a validação complementar do formulário e os eventos do Google Analytics.
- `obrigado.html` é a página de confirmação usada pelo FormSubmit.
- `img/` e `docs/` contêm imagens e documentos. O PDF de currículo existente está desatualizado e a seção de contato oferece solicitação por e-mail.

## GitHub Pages

O histórico público confirma publicação a partir de `main`. O site usa os arquivos estáticos na raiz do repositório e caminhos relativos para imagens, estilos, scripts e documentos, compatíveis com a rota `/Portfolio/`. Ao alterar classes utilitárias, regenere e versione `tailwind.css` junto com o HTML.

Na versão local, o formulário mantém o destino de produção e redireciona para a página de confirmação publicada após o envio.
