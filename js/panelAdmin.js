const addVinyl = async (vinyl) => {
    const response = await fetch('http://localhost:3000/vinyl', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(vinyl)
    });

    return await response.json();
}

const getVynil = async (idVinyl) => {
    const response = await fetch(`http://localhost:3000/vinyl/${idVinyl}`);
    return await response.json();
}

const getVynils = async () => {
    const response = await fetch(`http://localhost:3000/vinyl/`);
    return await response.json();
}



const vynil = {
    "portada": null,
    "titulo_album": "Thriller",
    "sello_catalogo": "Epic Records PCS 7088",
    "artista": "Michael Jackson",
    "genero": "Pop Clásico",
    "prensaje": "UK Gatefold",
    "ano": 1982,
    "precio": 42.5,
    "stock_uds": 8
}
const result = await getVynil(3);
console.log(result);

const putVinyl = async (id, body) => {
    const response = await fetch(`http://localhost:3000/vinyl/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    })
    return await response;
}

const patchVynil = async (id, campo) => {
    const response = await fetch(`http://localhost:3000/vinyl/${id}`, {
        method: "PATCH",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(campo)
    })
    return await response;
}

const deleteVinyl = async (idVinyl) => {
    const response = await fetch(`http://localhost:3000/vinyl/${idVinyl}`, {
        method: "DELETE",
    });
    return { msg: 'vinilo eliminado' };
}

// POST - Crear usuario administrador
const addUserAdmin = async (user) => {
    const response = await fetch('http://localhost:3000/usuario-admin', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    });

    return await response.json();
};


// GET - Consultar usuario administrador por ID
const getUserAdmin = async (id) => {
    const response = await fetch(`http://localhost:3000/usuario-admin/${id}`);

    return await response.json();
};


// PUT - Reemplazar usuario administrador
const putUserAdmin = async (id, body) => {
    const response = await fetch(`http://localhost:3000/usuario-admin/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });

    return await response.json();
};


// PATCH - Modificar parcialmente usuario administrador
const patchUserAdmin = async (id, campo) => {
    const response = await fetch(`http://localhost:3000/usuario-admin/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(campo)
    });

    return await response.json();
};


// DELETE - Eliminar usuario administrador
const deleteUserAdmin = async (id) => {
    const response = await fetch(`http://localhost:3000/usuario-admin/${id}`, {
        method: 'DELETE'
    });

    return { msg: "Usuario administrador eliminado" };
};