const campoBusca = document.getElementById('busca');
const botoes = document.querySelectorAll('[data-filtro]');
const itens = document.querySelectorAll('#lista li');
const indicador = document.getElementById('resultado');
const aviso = document.getElementById('vazio');

let filtroAtual = 'todas';

// Deixa o texto em minúsculas e sem acentos, para "japao" achar "Japão"
function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function atualizarLista() {
  const termo = normalizar(campoBusca.value.trim());
  let visiveis = 0;

  itens.forEach(function (item) {
    const nome = normalizar(item.querySelector('h3').textContent);
    const passaFiltro = filtroAtual === 'todas' || item.dataset.confederacao === filtroAtual;
    const passaBusca = nome.includes(termo);
    const mostrar = passaFiltro && passaBusca;

    item.hidden = !mostrar;

    if (mostrar) {
      visiveis++;
    }
  });

  indicador.textContent = 'Exibindo ' + visiveis + (visiveis === 1 ? ' seleção' : ' seleções');
  aviso.hidden = visiveis > 0;
}

botoes.forEach(function (botao) {
  botao.addEventListener('click', function () {
    filtroAtual = botao.dataset.filtro;

    botoes.forEach(function (outro) {
      outro.setAttribute('aria-pressed', outro === botao);
    });

    atualizarLista();
  });
});

campoBusca.addEventListener('input', atualizarLista);

atualizarLista();