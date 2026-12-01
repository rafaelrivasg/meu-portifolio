# Meu portfólio — Rafael Rivas Garcia

Meu portfólio pessoal, desenvolvido com React, TypeScript e CSS responsivo. Apresenta minha formação em Engenharia de Software na UCSAL, meus interesses em desenvolvimento e Dados/BI, as tecnologias que estudo e meus contatos.

[**Acessar portfólio online**](https://meu-portifolio-mu-kohl.vercel.app/)

## Funcionalidades

- Interface responsiva com navegação adaptada para celular.
- Foto de perfil e apresentação pessoal.
- Tecnologias e ferramentas organizadas por área, com ícones.
- Download do currículo em PDF na apresentação.
- Contatos por LinkedIn, GitHub e e-mail.
- Navegação por teclado, foco visível e suporte a movimento reduzido.
- Estrutura pronta para receber projetos pessoais; a seção fica oculta enquanto estiver vazia.

## Tecnologias do site

React 19, TypeScript, Vite e CSS. Os testes usam Node.js, jsdom e esbuild.

## Executar localmente

Requer Node.js 20.19+ ou 22.12+ e npm.

```bash
git clone https://github.com/rafaelrivasg/meu-portifolio.git
cd meu-portifolio
npm install
npm run dev
```

Abra o endereço apresentado pelo Vite. Execute os comandos dentro da pasta do projeto, onde está o arquivo `package.json`.

## Testar e gerar a versão de produção

```bash
npm test
npm run build
npm run preview
```

O build gera a pasta `dist/`. Os 11 testes verificam contatos, currículo, navegação, menu, renderização condicional de projetos, ícones e contrastes principais.

## Organização

- `src/data/portfolio.ts`: informações pessoais, links, tecnologias e projetos.
- `src/components/`: componentes reutilizáveis da interface.
- `src/styles.css`: estilos, cores, tipografia e responsividade.
- `public/icons/`: ícones SVG utilizados no site.
- `public/documents/`: currículo em PDF.
- `tests/`: testes automatizados.

Para atualizar o currículo, substitua `public/documents/Curriculo_Rafael_Rivas_Garcia.pdf`. Para adicionar projetos reais, preencha o array `projects` em `src/data/portfolio.ts`.

## Design e créditos

Interface adaptada da referência [vigads.com.br — Community, no Figma](https://www.figma.com/design/dNj1cgEI7FAHVJuh97DJeJ/vigads.com.br--Community-?node-id=100-2), com conteúdo próprio e paleta preta, branca e laranja. Os ícones Devicon estão sujeitos à licença MIT incluída em `public/icons/LICENSE.txt`; alguns símbolos funcionais foram desenhados para o site. A foto é carregada do meu perfil público do GitHub.

## Contato

- [LinkedIn](https://www.linkedin.com/in/rafaelrivas-link)
- [GitHub](https://github.com/rafaelrivasg)
- [E-mail](mailto:rafaelrivasgarciarrg@gmail.com)
