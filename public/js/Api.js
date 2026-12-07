
const API_URL = '/api';

async function realizarPeticion(ruta, opciones = {}) {
    const token = localStorage.getItem('token');

    const headers = {
        'Content-Type': 'application/json',
        ...opciones.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const respuesta = await fetch(`${API_URL}${ruta}`, {
        ...opciones,
        headers
    });

    const resultado = await respuesta.json();

        if (!respuesta.ok) {
        throw new Error(
            resultado.mensaje || resultado.message || 'Error al comunicarse con el servidor'
        );
    }


    return resultado;
}
