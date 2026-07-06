// carrito.js
// Lógica del carrito de compras y helpers de catálogo (productos/categorías/
// precios) usados también por main.js y favoritos.js.

const CLAVE_CARRITO = "beautyshop-carrito";

// --- Helpers de catálogo ---
// cargarCatalogo() existe como punto de entrada async para que las páginas
// que ya lo esperan con "await" (como detalle-favorito.html) sigan
// funcionando igual. No hay una carga de red real: productos.js ya dejó
// PRODUCTOS y CATEGORIAS disponibles como variables globales.
async function cargarCatalogo() {
  return Promise.resolve();
}

function obtenerProducto(id) {
  return PRODUCTOS.find((producto) => producto.id === id);
}

function obtenerCategoria(id) {
  return CATEGORIAS.find((categoria) => categoria.id === id);
}

function formatearPrecio(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(valor);
}

function precioFinal(producto) {
  return Math.round(producto.precio * (1 - producto.descuento / 100));
}

// --- Carrito ---
function obtenerCarrito() {
  return obtenerLista(CLAVE_CARRITO);
}

function guardarCarrito(carrito) {
  guardarLista(CLAVE_CARRITO, carrito);
  actualizarContadorCarrito();
}

function agregarAlCarrito(id) {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (item) {
    item.cantidad += 1;
  } else {
    carrito.push({ id, cantidad: 1 });
  }
  guardarCarrito(carrito);
  if (document.getElementById("lista-carrito")) renderizarCarrito();
}

function cambiarCantidad(id, delta) {
  const carrito = obtenerCarrito();
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  const nuevoCarrito = item.cantidad > 0 ? carrito : carrito.filter((i) => i.id !== id);
  guardarCarrito(nuevoCarrito);
  renderizarCarrito();
}

function quitarDelCarrito(id) {
  guardarCarrito(obtenerCarrito().filter((i) => i.id !== id));
  renderizarCarrito();
}

function vaciarCarrito() {
  guardarCarrito([]);
  renderizarCarrito();
}

function actualizarContadorCarrito() {
  const total = obtenerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
  actualizarBadge("contador-carrito", total);
}

// --- Render de la página carrito.html ---
function renderizarCarrito() {
  const contenedor = document.getElementById("lista-carrito");
  const vacio = document.getElementById("carrito-vacio");
  if (!contenedor || !vacio) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    contenedor.innerHTML = "";
    vacio.hidden = false;
  } else {
    vacio.hidden = true;
    contenedor.innerHTML = carrito
      .map((item) => {
        const producto = obtenerProducto(item.id);
        if (!producto) return "";
        const precio = precioFinal(producto);
        return `
          <div class="item-carrito card border rounded-4 p-3 d-flex flex-row align-items-center gap-3">
            <img src="${rutaBase()}${producto.imagen}" alt="${producto.nombre}" style="width:80px;height:80px;object-fit:cover;border-radius:10px">
            <div class="flex-grow-1">
              <h3 class="fs-6 fw-semibold mb-1">${producto.nombre}</h3>
              <div class="text-muted small">${formatearPrecio(precio)} <span data-i18n="carrito.cadaUno">c/u</span></div>
            </div>
            <div class="cantidad-item-carrito d-flex align-items-center gap-2">
              <button type="button" class="btn btn-sm btn-outline-secondary" data-restar="${producto.id}" data-i18n-aria="carrito.restarUnidad" aria-label="Restar unidad">-</button>
              <span>${item.cantidad}</span>
              <button type="button" class="btn btn-sm btn-outline-secondary" data-sumar="${producto.id}" data-i18n-aria="carrito.sumarUnidad" aria-label="Sumar unidad">+</button>
            </div>
            <div class="subtotal-item-carrito text-end" style="min-width:90px">${formatearPrecio(precio * item.cantidad)}</div>
            <button type="button" class="btn btn-sm btn-link text-danger" data-eliminar="${producto.id}" data-i18n-aria="carrito.eliminarProducto" aria-label="Eliminar producto">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>`;
      })
      .join("");
  }

  const subtotal = carrito.reduce((suma, item) => {
    const producto = obtenerProducto(item.id);
    return producto ? suma + producto.precio * item.cantidad : suma;
  }, 0);
  const total = carrito.reduce((suma, item) => {
    const producto = obtenerProducto(item.id);
    return producto ? suma + precioFinal(producto) * item.cantidad : suma;
  }, 0);
  const descuento = subtotal - total;

  document.getElementById("subtotal-carrito").textContent = formatearPrecio(subtotal);
  document.getElementById("descuento-carrito").textContent = formatearPrecio(descuento);
  document.getElementById("total-carrito").textContent = formatearPrecio(total);
  document.getElementById("boton-comprar").disabled = carrito.length === 0;

  if (typeof aplicarTraducciones === "function") aplicarTraducciones();
}

// --- Eventos delegados (funcionan en cualquier página) ---
document.addEventListener("click", (evento) => {
  const botonAgregar = evento.target.closest("[data-agregar-carrito]");
  if (botonAgregar) {
    agregarAlCarrito(Number(botonAgregar.dataset.agregarCarrito));
  }

  const botonRestar = evento.target.closest("[data-restar]");
  if (botonRestar) cambiarCantidad(Number(botonRestar.dataset.restar), -1);

  const botonSumar = evento.target.closest("[data-sumar]");
  if (botonSumar) cambiarCantidad(Number(botonSumar.dataset.sumar), 1);

  const botonEliminar = evento.target.closest("[data-eliminar]");
  if (botonEliminar) quitarDelCarrito(Number(botonEliminar.dataset.eliminar));

  const botonVaciar = evento.target.closest("#boton-vaciar");
  if (botonVaciar) vaciarCarrito();

  const botonComprar = evento.target.closest("#boton-comprar");
  if (botonComprar && !botonComprar.disabled) {
    const mensaje = (typeof traducciones !== "undefined" && traducciones["carrito.gracias"])
      || "¡Gracias por tu compra! (pasarela de pago en desarrollo)";
    alert(mensaje);
    vaciarCarrito();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorCarrito();
  if (document.getElementById("lista-carrito")) renderizarCarrito();
});
