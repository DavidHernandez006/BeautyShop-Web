// modo-oscuro.js
// El tema inicial ya se aplica con un script inline en el <head> de cada
// página (para evitar el parpadeo de color al cargar). Aquí solo se maneja
// el clic del botón y se guarda la preferencia elegida.

function aplicarIconoTema(tema) {
  document.querySelectorAll(".boton-tema i").forEach((icono) => {
    icono.className = tema === "claro" ? "fa-solid fa-moon" : "fa-solid fa-sun";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  aplicarIconoTema(document.documentElement.dataset.tema);
});

document.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".boton-tema");
  if (!boton) return;

  const temaActual = document.documentElement.dataset.tema;
  const temaNuevo = temaActual === "claro" ? "oscuro" : "claro";

  document.documentElement.dataset.tema = temaNuevo;
  localStorage.setItem("beautyshop-tema", temaNuevo);
  aplicarIconoTema(temaNuevo);
});
