
const API_URL = "http://localhost:3000";

// 1. Guarda la sesión del usuario
function guardarSesion(usuario, recordar) {
  
  const datos = {
    id: usuario.id,
    nombre: usuario.nombre,
    correo: usuario.correo
  };

 
  if (recordar) {
    localStorage.setItem("sesion", JSON.stringify(datos));
  } else {
    sessionStorage.setItem("sesion", JSON.stringify(datos));
  }
}


function obtenerSesion() {
  const texto = localStorage.getItem("sesion") || sessionStorage.getItem("sesion");

  if (texto === null) {
    return null;
  }


  return JSON.parse(texto);
}


function cerrarSesion() {
  localStorage.removeItem("sesion");
  sessionStorage.removeItem("sesion");
  window.location.href = "login.html";
}


function protegerPagina() {
  if (obtenerSesion() === null) {
    window.location.href = "login.html";
  }
}