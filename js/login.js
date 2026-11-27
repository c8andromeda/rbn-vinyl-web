// ===== login.js =====
// Lógica de la página de inicio de sesión.


if (obtenerSesion() !== null) {
  window.location.href = "panel.html";
}

// Traemos los elementos del HTML que vamos a usar
const formulario = document.getElementById("formulario-login");
const inputCorreo = document.getElementById("correo");
const inputPassword = document.getElementById("password");
const checkRecordar = document.getElementById("recordar");
const mensajeError = document.getElementById("mensaje-error");
const textoError = document.getElementById("texto-error");
const botonOjo = document.getElementById("boton-ojo");
const botonDescartar = document.getElementById("boton-descartar");
const botonReintentar = document.getElementById("boton-reintentar");

// Funciones para mostrar y ocultar el mensaje de error
function mostrarError(mensaje) {
  textoError.textContent = mensaje;
  mensajeError.classList.remove("d-none");
}

function ocultarError() {
  mensajeError.classList.add("d-none");
}


formulario.addEventListener("submit", async function (evento) {
  // Evita que la página se recargue
  evento.preventDefault();
  ocultarError();

  
  const correo = inputCorreo.value.trim();
  const password = inputPassword.value.trim();

  // Validación: los dos campos son obligatorios
  if (correo === "" || password === "") {
    mostrarError("Debes escribir tu correo y tu contraseña.");
    return; // detiene la función aquí
  }

 
  try {
    // Pedimos a JSON Server los usuarios que tengan ese correo
    const respuesta = await fetch(API_URL + "/usuarios?correo=" + correo);
    const usuarios = await respuesta.json(); 

    
    if (usuarios.length === 0) {
      mostrarError("Por favor verifica tu correo y contraseña.");
      return;
    }


    const usuario = usuarios[0];

    if (usuario.password !== password) {
      mostrarError("Por favor verifica tu correo y contraseña.");
      return;
    }

    
    guardarSesion(usuario, checkRecordar.checked);
    window.location.href = "panel.html";

  } catch (error) {
    mostrarError("No se pudo conectar con el servidor. Intenta más tarde.");
  }
});


botonOjo.addEventListener("click", function () {
  const icono = botonOjo.querySelector("span");

  if (inputPassword.type === "password") {
    inputPassword.type = "text";
    icono.textContent = "visibility_off";
  } else {
    inputPassword.type = "password";
    icono.textContent = "visibility";
  }
});


botonDescartar.addEventListener("click", ocultarError);

botonReintentar.addEventListener("click", function () {
  ocultarError();
  inputPassword.value = "";  
  inputPassword.focus();     
});