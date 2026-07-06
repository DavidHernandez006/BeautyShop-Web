// login.js
// Autenticación 100% simulada en el navegador con localStorage.

const CLAVE_USUARIOS = "beautyshop-usuarios";
const CLAVE_SESION = "beautyshop-sesion";

function obtenerUsuarios() {
  return obtenerLista(CLAVE_USUARIOS);
}

function guardarUsuarios(lista) {
  guardarLista(CLAVE_USUARIOS, lista);
}

function obtenerSesion() {
  try {
    const datos = localStorage.getItem(CLAVE_SESION);
    return datos ? JSON.parse(datos) : null;
  } catch {
    return null;
  }
}

function iniciarSesion(usuario) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify({ nombre: usuario.nombre, correo: usuario.correo }));
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  location.href = "login.html";
}

function mostrarError(idElemento, mensaje) {
  const elemento = document.getElementById(idElemento);
  if (!elemento) return;
  elemento.textContent = mensaje;
  elemento.hidden = false;
}

function ocultarError(idElemento) {
  const elemento = document.getElementById(idElemento);
  if (elemento) elemento.hidden = true;
}

function manejarRegistro(evento) {
  evento.preventDefault();
  ocultarError("error-registro");

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const clave = document.getElementById("clave").value;

  const usuarios = obtenerUsuarios();
  if (usuarios.some((usuario) => usuario.correo === correo)) {
    mostrarError("error-registro", "Ya existe una cuenta con ese correo.");
    return;
  }

  const nuevoUsuario = { nombre, correo, clave };
  guardarUsuarios([...usuarios, nuevoUsuario]);
  iniciarSesion(nuevoUsuario);
  location.href = "perfil.html";
}

function manejarLogin(evento) {
  evento.preventDefault();
  ocultarError("error-login");

  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const clave = document.getElementById("clave").value;

  const usuario = obtenerUsuarios().find((u) => u.correo === correo && u.clave === clave);
  if (!usuario) {
    mostrarError("error-login", "Correo o contraseña incorrectos.");
    return;
  }

  iniciarSesion(usuario);
  location.href = "perfil.html";
}

function inicializarPerfil() {
  const sesion = obtenerSesion();
  if (!sesion) {
    location.href = "login.html";
    return;
  }
  const nombreEl = document.getElementById("perfil-nombre");
  const correoEl = document.getElementById("perfil-correo");
  if (nombreEl) nombreEl.textContent = sesion.nombre;
  if (correoEl) correoEl.textContent = sesion.correo;
}

document.addEventListener("DOMContentLoaded", () => {
  const formRegistro = document.getElementById("form-registro");
  if (formRegistro) formRegistro.addEventListener("submit", manejarRegistro);

  const formLogin = document.getElementById("form-login");
  if (formLogin) formLogin.addEventListener("submit", manejarLogin);

  const botonCerrarSesion = document.getElementById("boton-cerrar-sesion");
  if (botonCerrarSesion) botonCerrarSesion.addEventListener("click", cerrarSesion);

  if (document.getElementById("perfil-nombre")) inicializarPerfil();
});
