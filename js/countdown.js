
const dataAbertura = new Date('2027-06-24T00:00:00-03:00');

const elDias = document.getElementById('dias');
const elHoras = document.getElementById('horas');
const elMinutos = document.getElementById('minutos');
const elSegundos = document.getElementById('segundos');

function atualizarContagem() {
  const agora = new Date();
  const diferenca = dataAbertura - agora; // resultado em milissegundos

  if (diferenca <= 0) {
    elDias.textContent = '0';
    elHoras.textContent = '00';
    elMinutos.textContent = '00';
    elSegundos.textContent = '00';
    clearInterval(temporizador);
    return;
  }

  const totalSegundos = Math.floor(diferenca / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  elDias.textContent = dias;
  elHoras.textContent = String(horas).padStart(2, '0');
  elMinutos.textContent = String(minutos).padStart(2, '0');
  elSegundos.textContent = String(segundos).padStart(2, '0');
}

const temporizador = setInterval(atualizarContagem, 1000);
atualizarContagem();