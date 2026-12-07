
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

    if (!token || usuario.rol !== 'CLIENTE') {
        window.location.href = 'login.html';
        return;
    }

    cargarVacunas();
    cargarAplicaciones();
});

async function cargarVacunas() {
    const tabla = document.getElementById('tabla-vacunas');

    try {
        const respuesta = await realizarPeticion('/mis-vacunas');

        const vacunas = Array.isArray(respuesta)
            ? respuesta
            : respuesta.vacunas || respuesta.data || [];

        tabla.innerHTML = '';

        if (vacunas.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="3" class="text-center">
                        No hay vacunas registradas.
                    </td>
                </tr>
            `;
            return;
        }

        vacunas.forEach(vacuna => {
            const fila = document.createElement('tr');

            agregarCelda(fila, vacuna.id_vacunas);
            agregarCelda(fila, vacuna.nombre);
            agregarCelda(fila, vacuna.descripcion);

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error('Error al cargar vacunas:', error);

        tabla.innerHTML = `
            <tr>
                <td colspan="3" class="text-center text-danger">
                    No fue posible cargar las vacunas.
                </td>
            </tr>
        `;
    }
}

async function cargarAplicaciones() {
    const tabla = document.getElementById('tabla-aplicaciones');

    try {
        const respuesta = await realizarPeticion('/mis-vacunas-aplicadas');

        const aplicaciones = Array.isArray(respuesta)
            ? respuesta
            : respuesta.aplicaciones || respuesta.data || [];

        tabla.innerHTML = '';

        if (aplicaciones.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">
                        No hay vacunas aplicadas registradas.
                    </td>
                </tr>
            `;
            return;
        }

        aplicaciones.forEach(aplicacion => {
            const fila = document.createElement('tr');

            agregarCelda(
                fila,
                aplicacion.id_vacunas_mascotas
            );

            agregarCelda(
                fila,
                aplicacion.nombre_mascota ||
                aplicacion.mascota ||
                aplicacion.id_mascota
            );

            agregarCelda(
                fila,
                aplicacion.nombre_vacuna ||
                aplicacion.vacuna ||
                aplicacion.id_vacunas
            );

            agregarCelda(fila, aplicacion.dosis);
            agregarCelda(fila, aplicacion.observaciones);

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error('Error al cargar aplicaciones:', error);

        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    No fue posible cargar las aplicaciones.
                </td>
            </tr>
        `;
    }
}

function agregarCelda(fila, valor) {
    const celda = document.createElement('td');
    celda.textContent = valor ?? 'No disponible';
    fila.appendChild(celda);
}
