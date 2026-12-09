const formulario = document.getElementById('form-palpite');
const mensagem = document.getElementById('mensagem-palpite');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const golsA = formulario.elements['gols-a'].value;
  const golsB = formulario.elements['gols-b'].value;

  mensagem.textContent = 'Palpite registrado: ' + golsA + ' x ' + golsB + ' (demonstração, ainda não é salvo).';
  formulario.reset();
});