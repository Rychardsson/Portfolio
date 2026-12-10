# Portfólio de Rychardsson Souza

<img src="img/icone.png" alt="Monograma RY" width="72" height="72">

**Engenharia de Dados · IA Aplicada · Infraestrutura e Cloud · Backend**

Trabalho com ETL, APIs e integração de sistemas, além de suporte N2, monitoramento de redes e automação com Python. Neste portfólio, apresento minha atuação no NTI da UFAL, na Hidro Solo, na Imobiliária UNI e na Residência TIC Brisa.

[Visitar portfólio](https://rychardsson.github.io/Portfolio/) · [LinkedIn](https://www.linkedin.com/in/rychardssonsouza/) · [Contato e currículo](https://rychardsson.github.io/Portfolio/#contact)

## Projetos em destaque

| Projeto | O que o projeto faz |
| --- | --- |
| [Validador de CSV](https://github.com/Rychardsson/Validador-CSV) | Verifica colunas obrigatórias, formatos e duplicidades antes da ingestão de dados. |
| [Wiki corporativa na AWS](https://github.com/Rychardsson/Agente-de-Gestao-de-Base-de-Conhecimentos-de-uma-Empresa) | Propõe uma arquitetura para consultar documentos corporativos com busca híbrida e respostas com referências. |
| [Agente de atendimento](https://github.com/Rychardsson/artefact-desafio-ia) | Consulta catálogo e políticas por meio de ferramentas em Python. [Conversa de exemplo](https://github.com/Rychardsson/artefact-desafio-ia/blob/main/examples/conversation-01-price.md). |
| [Testes de fornecedores](https://github.com/Rychardsson/projeto-automacao-cypress) | Valida operações de cadastro com Cypress, SQLite e GitHub Actions. |
| [API de cadastro](https://github.com/Rychardsson/api-cadastro-pytest) | Gerencia perfis por API REST com FastAPI, JWT e testes automatizados. |
| [Minimal API de veículos](https://github.com/Rychardsson/ASP.NET-minimal-api) | Gerencia veículos e administradores com ASP.NET Core, MySQL e Swagger. |

## Executar localmente

O site usa HTML, CSS, JavaScript e Tailwind CSS. Com Node.js e npm instalados, execute na raiz do repositório:

```sh
npm ci
npm run build:css
npx --yes http-server . -p 8080
```

Abra [http://localhost:8080](http://localhost:8080/). Use `npm run watch:css` para recompilar o Tailwind durante a edição e `node --check script.js` para verificar a sintaxe do JavaScript.

O formulário usa o FormSubmit em produção. Um envio feito a partir do ambiente local também pode chegar à caixa postal do portfólio e redirecionar para a página de confirmação publicada.

## Estrutura

| Arquivo | Função |
| --- | --- |
| [`index.html`](index.html) | Conteúdo do portfólio, metadados de compartilhamento e formulário. |
| [`style.css`](style.css) | Estilos responsivos e temas claro e escuro. |
| [`script.js`](script.js) | Menu, preferência de tema, validação complementar do formulário e eventos do Google Analytics. |
| [`tailwind-input.css`](tailwind-input.css), [`tailwind.config.js`](tailwind.config.js) e [`tailwind.css`](tailwind.css) | Entrada, configuração e saída versionada do Tailwind. |
| [`obrigado.html`](obrigado.html) | Confirmação após o envio do formulário. |
| [`img/icone.png`](img/icone.png) | Ícone RY usado no cabeçalho e na aba do navegador. |

## Publicação

O GitHub Pages serve os arquivos estáticos da raiz da branch `main` em `/Portfolio/`. Os caminhos relativos mantêm os recursos disponíveis nessa rota. Se você alterar classes do Tailwind, execute `npm run build:css` e inclua o CSS gerado na mesma alteração.
