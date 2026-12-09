# Elas em Campo — Copa do Mundo Feminina 2027

Portal independente sobre a Copa do Mundo Feminina de 2027, desenvolvido como
projeto da disciplina de Desenvolvimento Web.

> Este site não tem vínculo oficial com a FIFA. Os dados de seleções e partidas
> são exemplos para demonstração e devem ser substituídos pelos dados oficiais.

## Páginas

- **Início** (`index.html`): apresentação do portal, contador regressivo para a
  abertura, banner de ingressos e atalhos para as demais páginas.
- **Seleções** (`selecoes.html`): cards das seleções, com busca por nome e
  filtro por confederação.
- **Jogos** (`jogos.html`): partidas da fase de grupos, etapas das eliminatórias
  e um formulário de palpite recreativo.

## Funcionalidades em JavaScript

- Contador regressivo até a data de abertura (`js/countdown.js`).
- Busca por nome e filtro por confederação, combinados, com indicador de
  quantidade de seleções exibidas (`js/selecoes.js`).
- Formulário de palpite com validação do navegador e mensagem de confirmação.
  Nesta versão o palpite ainda não é salvo (`js/jogos.js`).

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis CSS, Flexbox e Grid)
- JavaScript puro, sem bibliotecas
- Fontes Archivo e Inter, pelo Google Fonts

## Estrutura de pastas

```
site-copa/
├── index.html
├── selecoes.html
├── jogos.html
├── css/
│   ├── tokens.css       variáveis: cores, fontes, espaçamentos
│   ├── base.css         reset, tipografia e utilitários globais
│   ├── components.css   header, footer, botões, cards, formulários
│   └── home.css         estilos exclusivos da página inicial
├── js/
│   ├── countdown.js
│   ├── selecoes.js
│   └── jogos.js
└── img/
```

## Como executar

Não precisa instalar nada. Baixe ou clone o repositório e abra o arquivo
`index.html` no navegador.

## Identidade visual

O projeto segue o guia de identidade visual "Elas em Campo": paleta de verdes,
off-white e detalhes em amarelo e coral, tipografia Archivo para títulos e
Inter para textos, e layout com abordagem mobile-first (pontos de quebra em
640 px, 1024 px e 1280 px).

## Convenções adotadas

- Nomes de classes seguindo BEM (`bloco__elemento--modificador`).
- Cores, fontes e espaçamentos centralizados em variáveis (`css/tokens.css`).
- Componentes reutilizáveis (`.btn`, `.badge`, `.card`, `.grade`, `.campo`).
- Acessibilidade: HTML semântico, link "Pular para o conteúdo", foco visível
  no teclado, `aria-current` na navegação e rótulos nos campos.

## Próximos passos

- Substituir os dados de exemplo pelos dados oficiais de seleções e partidas.
- Adicionar bandeiras e fotografias.
- Integrar o backend em Django, com templates e salvamento dos palpites.

## Equipe

- [Nome do integrante 1]
- [Nome do integrante 2]
- [Nome do integrante 3]

Disciplina: Desenvolvimento Web · Professora: [nome] · [Instituição] · 2026