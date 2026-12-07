
const tabla = document.getElementById('tablaCitas');
const btnActualizar = document.getElementById('btnActualizar');

async function cargarMisCitas() {
    try {
        const resultado = await realizarPeticion('/citas-veterinario');

        const citas = Array.isArray(resultado)
            ? resultado
            : resultado.citas || resultado.data || [];

        tabla.innerHTML = '';

        if (citas.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No tienes citas asignadas.
                    </td>
                </tr>`;
            return;
        }

        citas.forEach(cita => {
            const fila = document.createElement('tr');

            const datos = [
                cita.id_citas,
                cita.fecha,
                cita.hora,
                cita.nombre_mascota || cita.id_mascota,
                cita.nombre_cliente || cita.id_usuario,
                cita.motivo,
                cita.estado
            ];

            datos.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tabla.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    No fue posible cargar tus citas.
                </td>
            </tr>`;

        Swal.fire('Error', error.message, 'error');
    }
}

btnActualizar.addEventListener('click', cargarMisCitas);

cargarMisCitas();
