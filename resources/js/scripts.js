document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const pontos = document.querySelectorAll(".ponto");
  const btnAnterior = document.getElementById("ant");
  const btnProximo = document.getElementById("prox");
  let atual = 0;
  let timer;

  const mostrar = (indice) => {
    slides.forEach((slide, i) => slide.classList.toggle("ativo", i === indice));
    pontos.forEach((ponto, i) => ponto.classList.toggle("ativo", i === indice));
    atual = indice;
  };

  const proximo = () => mostrar((atual + 1) % slides.length);
  const anterior = () => mostrar((atual - 1 + slides.length) % slides.length);

  const iniciarAutoplay = () => {
    timer = setInterval(proximo, 4500);
  };

  const navegar = (acao) => {
    clearInterval(timer);
    acao();
    iniciarAutoplay();
  };

  btnProximo.addEventListener("click", () => navegar(proximo));
  btnAnterior.addEventListener("click", () => navegar(anterior));
  pontos.forEach((ponto, i) => {
    ponto.addEventListener("click", () => navegar(() => mostrar(i)));
  });

  iniciarAutoplay();
});