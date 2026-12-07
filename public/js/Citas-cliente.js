
const formCita = document.getElementById('formCita');
const tablaCitas = document.getElementById('tablaCitas');
const btnActualizar = document.getElementById('btnActualizar');
const btnGuardar = document.getElementById('btnGuardar');

const fechaInput = document.getElementById('fecha');

// Evitar seleccionar fechas anteriores al día actual
const hoy = new Date().toLocaleDateString('en-CA');
fechaInput.min = hoy;

async function cargarMisCitas() {
    try {
        const resultado = await realizarPeticion('/mis-citas');

        const citas = Array.isArray(resultado)
            ? resultado
            : resultado.citas || resultado.data || [];

        tablaCitas.innerHTML = '';

        if (citas.length === 0) {
            tablaCitas.innerHTML = `
                <tr>
                    <td colspan="7" class="text-center">
                        No tienes citas registradas.
                    </td>
                </tr>
            `;
            return;
        }

        citas.forEach(cita => {
            const fila = document.createElement('tr');

            const datos = [
                cita.id_citas,
                cita.fecha,
                cita.hora,
                cita.nombre_mascota || cita.id_mascota,
                cita.motivo,
                cita.estado
            ];

            datos.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            const celdaAcciones = document.createElement('td');

            if (String(cita.estado).toUpperCase() !== 'CANCELADA') {
                const botonCancelar = document.createElement('button');

                botonCancelar.textContent = 'Cancelar';
                botonCancelar.className = 'btn btn-danger btn-sm';

                botonCancelar.addEventListener('click', () => {
                    cancelarCita(cita.id_citas);
                });

                celdaAcciones.appendChild(botonCancelar);
            } else {
                celdaAcciones.textContent = 'Sin acciones';
            }

            fila.appendChild(celdaAcciones);
            tablaCitas.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tablaCitas.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    No fue posible cargar tus citas.
                </td>
            </tr>
        `;

        Swal.fire('Error', error.message, 'error');
    }
}

formCita.addEventListener('submit', async (e) => {
    e.preventDefault();

        const datos = {
        idMascota: Number(document.getElementById('idMascota').value),
        idVeterinario: Number(document.getElementById('idVeterinario').value),
        fecha: document.getElementById('fecha').value,
        hora: document.getElementById('hora').value,
        motivo: document.getElementById('motivo').value.trim()
    };

    if (!datos.idMascota || !datos.idVeterinario) {
        Swal.fire('Atención', 'Ingresa los identificadores de la mascota y del veterinario.', 'warning');
        return;
    }


    try {
        btnGuardar.disabled = true;
        btnGuardar.textContent = 'Enviando...';

        const respuesta = await realizarPeticion('/citas', {
            method: 'POST',
            body: JSON.stringify(datos)
        });

        await Swal.fire(
            'Solicitud enviada',
            respuesta.mensaje || 'La cita se registró correctamente.',
            'success'
        );

        formCita.reset();
        fechaInput.min = hoy;

        await cargarMisCitas();

    } catch (error) {
        console.error(error);
        Swal.fire('Error', error.message, 'error');

    } finally {
        btnGuardar.disabled = false;
        btnGuardar.textContent = 'Solicitar cita';
    }
});

async function cancelarCita(id) {
    const confirmacion = await Swal.fire({
        title: '¿Cancelar esta cita?',
        text: 'Esta acción modificará el estado de la cita.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, cancelar',
        cancelButtonText: 'Volver'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        const respuesta = await realizarPeticion(
            `/mis-citas/${id}/cancelar`,
            { method: 'PATCH' }
        );

        await Swal.fire(
            'Cita cancelada',
            respuesta.mensaje || 'La cita se canceló correctamente.',
            'success'
        );

        await cargarMisCitas();

    } catch (error) {
        console.error(error);
        Swal.fire('Error', error.message, 'error');
    }
}

btnActualizar.addEventListener('click', cargarMisCitas);

cargarMisCitas();
