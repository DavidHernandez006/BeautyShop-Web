// favoritos.js
// Lógica de la lista de favoritos. Sigue el mismo patrón que carrito.js
// (leer/guardar en localStorage vía almacen.js) 

const CLAVE_FAVORITOS = "beautyshop-favoritos";

function obtenerFavoritos() {
  return obtenerLista(CLAVE_FAVORITOS);
}

function guardarFavoritos(lista) {
  guardarLista(CLAVE_FAVORITOS, lista);
  actualizarContadorFavoritos();
}

function estaEnFavoritos(id) {
  return obtenerFavoritos().includes(id);
}

function toggleFavorito(id) {
  const favoritos = obtenerFavoritos();
  const nuevaLista = favoritos.includes(id)
    ? favoritos.filter((favoritoId) => favoritoId !== id)
    : [...favoritos, id];
  guardarFavoritos(nuevaLista);
}

function actualizarContadorFavoritos() {
  actualizarBadge("contador-favoritos", obtenerFavoritos().length);
}

// Pinta (corazón lleno/vacío) todos los botones de favorito visibles en la
// página actual, sin importar si están en una tarjeta de producto o en el
// detalle.
function pintarBotonesFavorito() {
  document.querySelectorAll("[data-fav-toggle]").forEach((boton) => {
    const id = Number(boton.dataset.favToggle);
    const activo = estaEnFavoritos(id);
    const icono = boton.querySelector("i");
    if (icono) icono.className = activo ? "fa-solid fa-heart" : "fa-regular fa-heart";
    boton.classList.toggle("text-primary", activo);
  });
}

function renderizarListaFavoritos(idGrid, idVacio) {
  const grid = document.getElementById(idGrid);
  const vacio = document.getElementById(idVacio);
  if (!grid) return;

  const favoritos = obtenerFavoritos().map(obtenerProducto).filter(Boolean);

  if (favoritos.length === 0) {
    grid.innerHTML = "";
    if (vacio) vacio.hidden = false;
  } else {
    if (vacio) vacio.hidden = true;
    grid.innerHTML = favoritos.map(crearTarjetaProducto).join("");
  }

  pintarBotonesFavorito();
  if (typeof aplicarTraducciones === "function") aplicarTraducciones();
}

function renderizarFavoritos() {
  renderizarListaFavoritos("grid-favoritos", "favoritos-vacio");
}

function renderizarFavoritosPerfil() {
  renderizarListaFavoritos("grid-perfil-favoritos", "perfil-favoritos-vacio");
}

document.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-fav-toggle]");
  if (!boton) return;
  toggleFavorito(Number(boton.dataset.favToggle));
  pintarBotonesFavorito();
  renderizarFavoritos();
  renderizarFavoritosPerfil();
});

document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorFavoritos();
  renderizarFavoritos();
  renderizarFavoritosPerfil();
  pintarBotonesFavorito();
});
