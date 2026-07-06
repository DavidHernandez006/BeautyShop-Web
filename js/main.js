// main.js
// Construye las tarjetas de producto y renderiza los grids de la home
// (destacados) y del catálogo (con búsqueda y filtro por categoría).

function crearTarjetaProducto(producto) {
  const enFavoritos = estaEnFavoritos(producto.id);
  const precioConDescuento = precioFinal(producto);
  const categoria = obtenerCategoria(producto.categoriaId);

  return `
    <div class="col">
      <div class="tarjeta-producto card border-0 h-100 rounded-4 p-2">
        <a href="${rutaPagina("detalle-favorito.html")}?id=${producto.id}" class="text-decoration-none text-reset">
          <div class="imagen-producto-wrap mb-2">
            <img src="${rutaBase()}${producto.imagen}" alt="${producto.nombre}" class="imagen-producto">
            ${producto.nuevo ? '<span class="etiqueta-producto" data-i18n="producto.nuevo">Nuevo</span>' : ""}
            ${producto.descuento > 0 ? `<span class="etiqueta-producto descuento">-${producto.descuento}%</span>` : ""}
          </div>
          <div class="categoria-producto">${categoria ? categoria.nombre : ""}</div>
          <h3 class="fs-6 fw-semibold mb-1">${producto.nombre}</h3>
        </a>
        <div class="precio-producto mb-2">
          ${formatearPrecio(precioConDescuento)}
          ${producto.descuento > 0 ? `<span class="precio-tachado text-muted">${formatearPrecio(producto.precio)}</span>` : ""}
        </div>
        <div class="d-flex gap-2 mt-auto">
          <button type="button" class="btn btn-primary btn-sm flex-grow-1" data-agregar-carrito="${producto.id}">
            <i class="fa-solid fa-cart-shopping me-1"></i><span data-i18n="producto.agregarCarrito">Agregar al carrito</span>
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm ${enFavoritos ? "text-primary" : ""}" data-fav-toggle="${producto.id}" data-i18n-aria="producto.agregarFavoritos" aria-label="Favorito">
            <i class="fa-${enFavoritos ? "solid" : "regular"} fa-heart"></i>
          </button>
        </div>
      </div>
    </div>`;
}

// --- Destacados (home) ---
function renderizarDestacados() {
  const grid = document.getElementById("grid-destacados");
  if (!grid) return;
  const destacados = PRODUCTOS.filter((producto) => producto.nuevo).slice(0, 8);
  const lista = destacados.length > 0 ? destacados : PRODUCTOS.slice(0, 8);
  grid.innerHTML = lista.map(crearTarjetaProducto).join("");
}

// --- Catálogo (búsqueda + filtro por categoría) ---
let categoriaActiva = "todas";
let terminoBusqueda = "";

function productosFiltrados() {
  return PRODUCTOS.filter((producto) => {
    const coincideCategoria = categoriaActiva === "todas" || producto.categoriaId === categoriaActiva;
    const coincideBusqueda = producto.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });
}

function renderizarChipsCategoria() {
  const contenedor = document.getElementById("filtros-categoria");
  if (!contenedor) return;
  const chips = [{ id: "todas", nombre: "Todas" }, ...CATEGORIAS];

  contenedor.innerHTML = chips
    .map((categoria) => `
      <button type="button"
        class="chip-categoria btn btn-sm btn-outline-secondary rounded-pill ${categoriaActiva === categoria.id ? "activo" : ""}"
        data-categoria="${categoria.id}">
        ${categoria.id === "todas" ? '<span data-i18n="catalogo.todas">Todas</span>' : categoria.nombre}
      </button>`)
    .join("");
}

function renderizarCatalogo() {
  const grid = document.getElementById("grid-catalogo");
  if (!grid) return;

  const lista = productosFiltrados();
  grid.innerHTML = lista.length > 0
    ? lista.map(crearTarjetaProducto).join("")
    : '<p class="text-center text-muted py-5" data-i18n="catalogo.sinResultados">No se encontraron productos.</p>';

  renderizarChipsCategoria();
  pintarBotonesFavorito();
  if (typeof aplicarTraducciones === "function") aplicarTraducciones();
}

document.addEventListener("click", (evento) => {
  const chip = evento.target.closest("[data-categoria]");
  if (!chip) return;
  const valor = chip.dataset.categoria;
  categoriaActiva = valor === "todas" ? "todas" : Number(valor);
  renderizarCatalogo();
});

document.addEventListener("input", (evento) => {
  const campo = evento.target.closest("#campo-busqueda");
  if (!campo) return;
  terminoBusqueda = campo.value;
  renderizarCatalogo();
});

document.addEventListener("DOMContentLoaded", () => {
  renderizarDestacados();
  renderizarCatalogo();
  pintarBotonesFavorito();
});
