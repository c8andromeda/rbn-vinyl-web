
const API_URL = "http://localhost:3000";

function obtenerRutaLogin() {
  return window.location.pathname.includes("/pages/") ||
    window.location.pathname.includes("/html/")
    ? "../login.html"
    : "login.html";
}

// 1. Guarda la sesión del usuario
function guardarSesion(usuario, recordar) {
  const datos = {
    id: usuario.id,
    nombre: usuario.nombre,
    correo: usuario.correo
  };

  const serializado = JSON.stringify(datos);
  sessionStorage.setItem("sesion", serializado);

  if (recordar) {
    localStorage.setItem("sesion", serializado);
  } else {
    localStorage.removeItem("sesion");
  }
}


function obtenerSesion() {
  const texto = sessionStorage.getItem("sesion") || localStorage.getItem("sesion");

  if (texto === null) {
    return null;
  }

  try {
    return JSON.parse(texto);
  } catch {
    localStorage.removeItem("sesion");
    sessionStorage.removeItem("sesion");
    return null;
  }
}


function cerrarSesion() {
  localStorage.removeItem("sesion");
  sessionStorage.removeItem("sesion");
  window.location.href = obtenerRutaLogin();
}


function protegerPagina() {
  if (obtenerSesion() === null) {
    window.location.href = obtenerRutaLogin();
  }
}