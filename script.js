const botaoMenu = document.querySelector('.menu');
const menu = document.querySelector('nav');
const titulo = document.querySelector('.digitando');

function alternarMenu() {
  const aberto = menu.classList.toggle('ativado');
  botaoMenu.setAttribute('aria-expanded', aberto);
}

const frases = [
  'Futuro dev Back\u2011End',
  'Estudante de ADS',
  'Praticando JavaScript',
  'Em busca de estágio',
];

let indiceFrase = 0;
let tamanho = 0;
let apagando = false;

function animarTitulo() {
  const frase = frases[indiceFrase];
  tamanho += apagando ? -1 : 1;
  titulo.textContent = frase.slice(0, tamanho);

  let espera = apagando ? 40 : 80;

  if (!apagando && tamanho === frase.length) {
    apagando = true;
    espera = 1800;
  } else if (apagando && tamanho === 0) {
    apagando = false;
    indiceFrase = (indiceFrase + 1) % frases.length;
    espera = 400;
  }

  setTimeout(animarTitulo, espera);
}

botaoMenu.addEventListener('click', alternarMenu);
menu.addEventListener('click', () => {
  menu.classList.remove('ativado');
  botaoMenu.setAttribute('aria-expanded', false);
});
animarTitulo();
