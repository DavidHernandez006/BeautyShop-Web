// almacen.js
// Utilidades genéricas compartidas por el resto de los scripts.
// Se aíslan aquí para no repetir la misma lógica en carrito.js y favoritos.js.

// --- Lectura/escritura genérica en localStorage ---
function obtenerLista(clave) {
  try {
    const datos = localStorage.getItem(clave);
    return datos ? JSON.parse(datos) : [];
  } catch {
    return [];
  }
}

function guardarLista(clave, lista) {
  localStorage.setItem(clave, JSON.stringify(lista));
}

// Actualiza todos los "badges" (contador-carrito, contador-favoritos, etc.)
// presentes en la página actual con un mismo número.
function actualizarBadge(claseBadge, cantidad) {
  document.querySelectorAll("." + claseBadge).forEach((elemento) => {
    elemento.textContent = cantidad;
  });
}

// --- Rutas relativas ---
// Como el sitio no usa un framework de rutas, estas dos funciones resuelven
// las rutas de imágenes y enlaces sin importar si la página actual está en
// la raíz (index.html) o dentro de /pages/.
function rutaBase() {
  return location.pathname.includes("/pages/") ? "../" : "";
}

function rutaPagina(nombreArchivo) {
  return rutaBase() === "" ? `pages/${nombreArchivo}` : nombreArchivo;
}
