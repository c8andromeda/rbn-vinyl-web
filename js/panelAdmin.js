const PANEL_API_URL = typeof API_URL !== "undefined" ? API_URL : "http://localhost:3000";

const requestJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al consultar ${url}`);
  }
  return await response.json();
};

// ===================== VINILOS =====================
const addVinyl = async (vinyl) => {
  return await requestJson(`${PANEL_API_URL}/vinyl`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(vinyl),
  });
};

const getVynil = async (idVinyl) => {
  return await requestJson(`${PANEL_API_URL}/vinyl/${encodeURIComponent(idVinyl)}`);
};

const getVynils = async () => {
  return await requestJson(`${PANEL_API_URL}/vinyl`);
};

// const result = await getVynil(3);
// console.log(result);

const putVinyl = async (id, body) => {
  return await requestJson(`${PANEL_API_URL}/vinyl/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
};

const patchVynil = async (id, campo) => {
  return await requestJson(`${PANEL_API_URL}/vinyl/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(campo),
  });
};

const deleteVinyl = async (idVinyl) => {
  await requestJson(`${PANEL_API_URL}/vinyl/${encodeURIComponent(idVinyl)}`, {
    method: "DELETE",
  });
  return { msg: "Vinilo eliminado" };
};

// ===================== USUARIO ADMIN =====================

// POST - Crear usuario administrador
const addUserAdmin = async (user) => {
  return await requestJson(`${PANEL_API_URL}/usuario-admin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
};

// GET - Consultar usuario administrador por ID
const getUserAdmin = async (id) => {
  return await requestJson(`${PANEL_API_URL}/usuario-admin/${encodeURIComponent(id)}`);
};

// PUT - Reemplazar usuario administrador
const putUserAdmin = async (id, body) => {
  return await requestJson(`${PANEL_API_URL}/usuario-admin/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
};

// PATCH - Modificar parcialmente usuario administrador
const patchUserAdmin = async (id, campo) => {
  return await requestJson(`${PANEL_API_URL}/usuario-admin/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(campo),
  });
};

// DELETE - Eliminar usuario administrador
const deleteUserAdmin = async (id) => {
  await requestJson(`${PANEL_API_URL}/usuario-admin/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  return { msg: "Usuario administrador eliminado" };
};

// ===================== DOM =====================
const tableInventary = document.getElementById("inventary-body");
const form = document.getElementById("vinyl-form");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const btnCancelar = document.getElementById("btn-cancelar");
const btnGuardar = document.getElementById("btn-guardar");
const formTitle = document.getElementById("form-title");
const alertArea = document.getElementById("alert-area");

const inputId = document.getElementById("vinyl-id");
const inputNombre = document.getElementById("nombre");
const inputSello = document.getElementById("sello");
const inputArtista = document.getElementById("artista");
const inputGenero = document.getElementById("genero");
const inputAno = document.getElementById("ano");
const inputPrensaje = document.getElementById("prensaje");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const inputDescripcion = document.getElementById("descripcion");
const inputUrl = document.getElementById("url");

let vinyls = [];

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#dee2e6"/><circle cx="40" cy="40" r="26" fill="#212529"/><circle cx="40" cy="40" r="8" fill="#0d6efd"/></svg>'
  );

// Evita que datos con HTML se ejecuten al pintarlos con innerHTML (XSS)
const limpiar = (valor) =>
  String(valor ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

let alertTimer;

const mostrarMensaje = (texto, tipo = "success") => {
  if (!alertArea) return;
  alertArea.innerHTML = `<div class="alert alert-${tipo}">${limpiar(texto)}</div>`;
  clearTimeout(alertTimer);
  alertTimer = setTimeout(() => {
    alertArea.innerHTML = "";
  }, 3000);
};

// Convierte un vinilo del db.json a los valores que usa el panel
const normalizar = (v) => ({
  id: v.id,
  portada: v.portada ?? "",
  titulo: v.titulo_album ?? "",
  sello: v.sello_catalogo ?? "",
  artista: v.artista ?? "",
  genero: v.genero ?? "",
  prensaje: v.prensaje ?? "",
  ano: v.ano ?? "",
  precio: Number(v.precio ?? 0),
  stock: Number(v.stock_uds ?? 0),
  descripcion: v.descripcion ?? "",
});

// ===================== TARJETAS =====================
const showStats = (data) => {
  const stock = data.reduce((acc, v) => acc + v.stock, 0);
  const generos = new Set(
    data.map((v) => String(v.genero).trim().toLowerCase()).filter(Boolean)
  );
  const valor = data.reduce((acc, v) => acc + v.precio * v.stock, 0);

  document.getElementById("stat-total").textContent = data.length;
  document.getElementById("stat-stock").textContent = stock;
  document.getElementById("stat-generos").textContent = generos.size;
  document.getElementById("stat-valor").textContent = `$${valor.toFixed(2)}`;
};

// ===================== TABLA =====================
const pintarTabla = (data) => {
  if (data.length === 0) {
    tableInventary.innerHTML = `<tr><td colspan="8" class="text-center text-muted">No hay vinilos para mostrar.</td></tr>`;
    return;
  }

  tableInventary.innerHTML = data
    .map(
      (vinyl) => `
        <tr>
          <td><img src="${limpiar(vinyl.portada) || PLACEHOLDER}" alt="Portada de ${limpiar(vinyl.titulo)}" width="40" onerror="this.onerror=null;this.src='${PLACEHOLDER}'"></td>
          <td>${limpiar(vinyl.titulo)}<br><small class="text-muted">${limpiar(vinyl.sello)}</small></td>
          <td>${limpiar(vinyl.artista)}</td>
          <td>${limpiar(vinyl.genero)}<br><small class="text-muted">${limpiar(vinyl.prensaje)}</small></td>
          <td>${limpiar(vinyl.ano)}</td>
          <td>$${vinyl.precio.toFixed(2)}</td>
          <td>${vinyl.stock} uds.</td>
          <td>
            <button class="btn btn-warning" data-accion="editar" data-id="${limpiar(vinyl.id)}">Editar</button>
            <button class="btn btn-danger mt-2" data-accion="eliminar" data-id="${limpiar(vinyl.id)}">Eliminar</button>
          </td>
        </tr>
      `
    )
    .join("");
};

const showInventary = async () => {
  try {
    const data = await getVynils();
    if (!Array.isArray(data)) {
      throw new Error('La respuesta no es una lista: revisa que db.json tenga la clave "vinyl"');
    }
    vinyls = data.map(normalizar);
    showStats(vinyls);
    buscar();
  } catch (error) {
    console.error(error);
    tableInventary.innerHTML = `<tr><td colspan="8" class="text-center text-danger">No se pudieron traer los datos. Revisa que json-server esté corriendo en http://localhost:3000.</td></tr>`;
  }
};

// ===================== BUSCADOR =====================
const buscar = () => {
  const texto = searchInput.value.trim().toLowerCase();
  const filtrados = vinyls.filter(
    (v) =>
      String(v.titulo).toLowerCase().includes(texto) ||
      String(v.artista).toLowerCase().includes(texto) ||
      String(v.genero).toLowerCase().includes(texto)
  );
  pintarTabla(filtrados);
};

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  buscar();
});
searchInput.addEventListener("input", buscar);

// ===================== FORMULARIO =====================
const limpiarFormulario = () => {
  form.reset();
  inputId.value = "";
  btnGuardar.textContent = "Guardar cambios";
  formTitle.innerHTML = "Registrar / Editar <strong> Vinilo </strong>";
  btnCancelar.classList.add("d-none");
};

btnCancelar.addEventListener("click", limpiarFormulario);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Mismos nombres de campo que tu db.json
  const vinyl = {
    portada: inputUrl.value.trim() || null,
    titulo_album: inputNombre.value.trim(),
    sello_catalogo: inputSello.value.trim(),
    artista: inputArtista.value.trim(),
    genero: inputGenero.value.trim(),
    prensaje: inputPrensaje.value.trim(),
    ano: Number(inputAno.value),
    precio: Number(inputPrecio.value),
    stock_uds: Number(inputStock.value),
    descripcion: inputDescripcion.value.trim(),
  };

  try {
    if (inputId.value) {
      // EDITAR (el id va en la URL, no en el body)
      await putVinyl(inputId.value, vinyl);
      mostrarMensaje("Vinilo actualizado");
    } else {
      // CREAR
      await addVinyl(vinyl);
      mostrarMensaje("Vinilo registrado");
    }

    limpiarFormulario();
    await showInventary();
  } catch (error) {
    console.error(error);
    mostrarMensaje("No se pudo guardar el vinilo", "danger");
  }
});

// ===================== EDITAR / ELIMINAR =====================
tableInventary.addEventListener("click", async (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const id = boton.dataset.id;

  try {
    if (boton.dataset.accion === "editar") {
      const vinyl = normalizar(await getVynil(id));
      inputId.value = vinyl.id;
      inputNombre.value = vinyl.titulo;
      inputSello.value = vinyl.sello;
      inputArtista.value = vinyl.artista;
      inputGenero.value = vinyl.genero;
      inputPrensaje.value = vinyl.prensaje;
      inputAno.value = vinyl.ano;
      inputPrecio.value = vinyl.precio;
      inputStock.value = vinyl.stock;
      inputDescripcion.value = vinyl.descripcion;
      inputUrl.value = vinyl.portada;

      btnGuardar.textContent = "Actualizar vinilo";
      formTitle.innerHTML = "Editando <strong> Vinilo </strong>";
      btnCancelar.classList.remove("d-none");
    }

    if (boton.dataset.accion === "eliminar") {
      if (!confirm("¿Seguro que deseas eliminar este vinilo?")) return;
      const result = await deleteVinyl(id);
      if (inputId.value === id) {
        limpiarFormulario();
      }
      mostrarMensaje(result.msg);
      await showInventary();
    }
  } catch (error) {
    console.error(error);
    mostrarMensaje("Ocurrió un error", "danger");
  }
});

// ===================== INICIO =====================
if (typeof protegerPagina === "function") {
  protegerPagina();
}

const sesionActual = typeof obtenerSesion === "function" ? obtenerSesion() : null;
const adminUserName = document.getElementById("admin-user-name");
if (adminUserName && sesionActual?.nombre) {
  adminUserName.innerHTML = `<i class="fa-regular fa-user"></i> ${limpiar(sesionActual.nombre)}`;
}

const btnLogout = document.getElementById("btn-logout");
if (btnLogout && typeof cerrarSesion === "function") {
  btnLogout.addEventListener("click", (e) => {
    e.preventDefault();
    cerrarSesion();
  });
}

showInventary();