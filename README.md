# Documentación general del proyecto BeautyShop

## Estructura de archivos

```
index.html            Página de inicio
pages/                Resto de páginas (catálogo, carrito, favoritos, etc.)
css/estilos.css       componentes propios (todo lo demás es Bootstrap)
css/modo-oscuro.css   Variables del tema claro
locales/es.json       Textos en español
locales/en.json       Textos en inglés
assets/images/        Imágenes de los 30 productos

js/productos.js       Datos: array de productos y categorías (única fuente de datos)
js/almacen.js         Utilidad genérica para leer/escribir listas en localStorage + rutas relativas
js/carrito.js         Lógica del carrito de compras (usa almacen.js)
js/favoritos.js       Lógica de favoritos (mismo patrón que carrito.js)
js/main.js            Construye las tarjetas de producto y renderiza catálogo/destacados
js/modo-oscuro.js     Alterna tema claro/oscuro
js/traduccion.js      Aplica las traducciones de locales/*.json
js/login.js           Registro/login/perfil simulados con localStorage
```

## 1) Descripción del proyecto
BeautyShop es un  e-commerce** de belleza.
- Tecnología: **HTML + CSS** (con Bootstrap 5) y **JavaScript nativo**.
- Datos sin backend: los productos se definen en un **array** en `js/productos.js`.
- Estado sin servidor: carrito, favoritos y “sesión” se guardan en el navegador usando **localStorage**.

## 2) Por qué funciona con JS y localStorage
- `localStorage` es una forma de guardar datos en el navegador.
- Cuando recargas la página, el navegador conserva esos datos.
- Así, el carrito no “se pierde” al cerrar/abrir el sitio (mientras el usuario no borre el almacenamiento).

## 3) Estructura de carpetas

### Raíz
- `index.html`: página de inicio (hero + sección “Destacados”).
- `README.md`: guía de uso y explicación general.

### `pages/`
Páginas extra del sitio, por ejemplo:
- `catalogo.html`: listado y filtros por categoría.
- `detalle-favorito.html`: vista del detalle relacionado a favoritos.
- `carrito.html`: muestra productos del carrito, totales y botones.
- `favoritos.html`: listado de favoritos.
- `login.html`, `registro.html`, `perfil.html`: pantallas relacionadas con el usuario.

### `css/`
- `css/estilos.css`: estilos base propios del proyecto.
- `css/modo-oscuro.css`: variables y ajustes para el tema oscuro.

### `locales/`
- `es.json`: textos en español.
- `en.json`: textos en inglés.

### `assets/images/`
Imágenes (JFIF/PNG) de los 30 productos.

### `js/`
- `productos.js`: 
  - Define `CATEGORIAS` y `PRODUCTOS`.
  - Es la “fuente única” de datos del catálogo.
- `almacen.js`:
  - Funciones reutilizables para guardar/leer listas en `localStorage`.
  - Evita duplicar lógica en carrito y favoritos.
- `carrito.js`:
  - Lógica para agregar/quitar productos.
  - Calcula totales (subtotal, descuento, total) y renderiza el carrito.
- `favoritos.js`:
  - Mantiene lista de favoritos usando el mismo patrón que carrito.
- `main.js`:
  - Construye tarjetas de producto.
  - Renderiza el catálogo y la sección de destacados.
- `modo-oscuro.js`:
  - Cambia entre tema claro/oscuro.
  - Ajusta variables y/o clases para el estilo.
- `traduccion.js`:
  - Lee `locales/*.json` y traduce elementos que tienen atributos `data-i18n`.
- `login.js`:
  - Simula registro/login.
  - Guarda usuarios y estado en `localStorage`.

## 4) Flujo general del e-commerce

### A) Catálogo y destacados
1. `main.js` toma los datos desde `productos.js`.
2. Crea tarjetas HTML para cada producto.
3. Inserta esas tarjetas en el DOM (página actual).

### B) Carrito
1. Al presionar “Agregar al carrito” (o equivalente), `carrito.js` actualiza una lista en `localStorage`.
2. El carrito se vuelve a renderizar para mostrar:
   - Cantidades
   - Precios
   - Descuentos
   - Total

### C) Favoritos
1. Al marcar un producto como favorito, `favoritos.js` actualiza otra lista en `localStorage`.
2. La página de favoritos muestra lo guardado.

### D) Login/Registro
1. `login.js` simula usuarios guardándolos en `localStorage`.
2. Se guarda el usuario activo para que el “perfil” muestre datos.

## 5) Temas (modo oscuro/claro)
- El CSS usa **variables** (CSS custom properties).
- `modo-oscuro.css` define valores alternos para el tema oscuro.
- `modo-oscuro.js` activa el tema seleccionado.

## 6) Traducciones (i18n)
- En el HTML hay textos marcados con atributos como `data-i18n="..."`.
- `traduccion.js` carga:
  - `locales/es.json` o `locales/en.json`
- Luego reemplaza el texto del sitio según la clave.

## 7) Estilos (`css/estilos.css`)
Puntos clave del archivo:
- Usa un bloque `:root { ... }` para definir **tokens de diseño** (colores, bordes, radios, fuentes).
- Estiliza componentes comunes:
  - Tarjetas de producto
  - Botones
  - Navegación
  - Hero de la página de inicio
- Se apoya en utilidades de Bootstrap y ajusta variables para mantener el estilo de marca.



## 8) Convenciones usadas (para código y formato)

### Lenguajes
- **HTML**: se usan clases (CSS/Bootstrap) y atributos `data-i18n` para traducciones.
- **CSS**:
  - Se usan **variables** con `:root` (colores, radios, fuentes) para que todo sea consistente.
  - Se sigue el estilo de “bloques” por sección (por ejemplo: Header, Hero, Carrito).
- **JavaScript**:
  - Se usan **arrays** y funciones para mantener el código claro.
  - Se evita mezclar muchas responsabilidades: “productos” solo contiene datos; “carrito/favoritos” hacen la lógica; “traduccion” solo aplica textos.

### Identación y estilo
- Indentación con **2 espacios**.
- Se prioriza el código legible: nombres descriptivos como `PRODUCTOS`, `CATEGORIAS`, `carrito`, `favoritos`.

### Formato
- Uso de comentarios breves para explicar secciones importantes.
- En el HTML: estructura por secciones (`header`, `main`, `footer`).

### Notas importantes
- `localStorage` guarda información **solo en el navegador**
- Para que funcione la traducción con `fetch`, se recomienda abrir con un servidor local (ej. **Live Server** en VS Code).

