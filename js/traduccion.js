// traduccion.js
// correspondiente al idioma activo (locales/es.json o locales/en.json) y
// reemplaza el texto de los elementos marcados.


let idiomaActual = localStorage.getItem("beautyshop-idioma") || "es";
let traducciones = {};

async function cargarIdioma(idioma) {
  try {
    const respuesta = await fetch(rutaBase() + "locales/" + idioma + ".json");
    traducciones = await respuesta.json();
  } catch (error) {
    console.warn("No se pudieron cargar las traducciones. ¿Estás sirviendo el proyecto con un servidor local?", error);
    traducciones = {};
  }
}

function aplicarTraducciones() {
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const clave = elemento.dataset.i18n;
    if (traducciones[clave]) elemento.textContent = traducciones[clave];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((elemento) => {
    const clave = elemento.dataset.i18nPlaceholder;
    if (traducciones[clave]) elemento.placeholder = traducciones[clave];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((elemento) => {
    const clave = elemento.dataset.i18nAria;
    if (traducciones[clave]) elemento.setAttribute("aria-label", traducciones[clave]);
  });

  document.querySelectorAll(".boton-idioma").forEach((boton) => {
    boton.textContent = idiomaActual === "es" ? "EN" : "ES";
  });
}

async function cambiarIdioma(idioma) {
  idiomaActual = idioma;
  localStorage.setItem("beautyshop-idioma", idioma);
  await cargarIdioma(idioma);
  aplicarTraducciones();
}

document.addEventListener("click", (evento) => {
  const boton = evento.target.closest(".boton-idioma");
  if (!boton) return;
  cambiarIdioma(idiomaActual === "es" ? "en" : "es");
});

document.addEventListener("DOMContentLoaded", async () => {
  await cargarIdioma(idiomaActual);
  aplicarTraducciones();
});
