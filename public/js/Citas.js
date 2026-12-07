
const formulario = document.getElementById('formularioCita');
const tabla = document.getElementById('tablaCitas');

const idCita = document.getElementById('idCita');
const idUsuario = document.getElementById('idUsuario');
const idVeterinario = document.getElementById('idVeterinario');
const idMascota = document.getElementById('idMascota');
const fecha = document.getElementById('fecha');
const hora = document.getElementById('hora');
const motivo = document.getElementById('motivo');
const estado = document.getElementById('estado');

const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');

let citas = [];

async function cargarCitas() {
    try {
        const resultado = await realizarPeticion('/citas');

        citas = Array.isArray(resultado)
            ? resultado
            : resultado.citas || resultado.data || [];

        tabla.innerHTML = '';

        if (citas.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="9" class="text-center">
                        No hay citas registradas.
                    </td>
                </tr>`;
            return;
        }

        citas.forEach(cita => {
            const fila = document.createElement('tr');

            fila.innerHTML = `
                <td>${cita.id_citas}</td>
                <td>${cita.nombre_cliente || cita.nombre_usuario || cita.id_usuario || ''}</td>
                <td>${cita.nombre_mascota || cita.id_mascota || ''}</td>
                <td>${cita.nombre_veterinario || cita.id_veterinario || ''}</td>
                <td>${cita.fecha || ''}</td>
                <td>${cita.hora || ''}</td>
                <td>${cita.motivo || ''}</td>
                <td>${cita.estado || ''}</td>
                <td>
                    <button class="btn btn-warning btn-sm mb-1"
                        onclick="editarCita(${cita.id_citas})">
                        Editar
                    </button>

                    <button class="btn btn-info btn-sm mb-1"
                        onclick="cambiarEstadoCita(${cita.id_citas})">
                        Cambiar estado
                    </button>
                </td>
            `;

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tabla.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-danger">
                    No fue posible cargar las citas.
                </td>
            </tr>`;

        Swal.fire('Error', error.message, 'error');
    }
}

async function editarCita(id) {
    try {
        const resultado = await realizarPeticion(`/citas/${id}`);

        const cita = resultado.cita || resultado.data || resultado;

        idCita.value = cita.id_citas;
        idUsuario.value = cita.id_usuario;
        idVeterinario.value = cita.id_veterinario;
        idMascota.value = cita.id_mascota;

        // Adaptar el formato de fecha y hora para los campos HTML.
        fecha.value = String(cita.fecha).substring(0, 10);
        hora.value = String(cita.hora).substring(0, 5);

        motivo.value = cita.motivo || '';
        estado.value = cita.estado || '';

        btnGuardar.disabled = false;
        btnCancelar.classList.remove('d-none');

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!idCita.value) return;

    const datos = {
        idUsuario: Number(idUsuario.value),
        idVeterinario: Number(idVeterinario.value),
        idMascota: Number(idMascota.value),
        fecha: fecha.value,
        hora: hora.value,
        motivo: motivo.value.trim(),
        estado: estado.value.trim()
    };

    try {
        await realizarPeticion(`/citas/${idCita.value}`, {
            method: 'PUT',
            body: JSON.stringify(datos)
        });

        Swal.fire('Actualizada', 'La cita se actualizó correctamente.', 'success');

        limpiarFormulario();
        cargarCitas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});

async function cambiarEstadoCita(id) {
    const cita = citas.find(item => Number(item.id_citas) === Number(id));

    if (!cita) return;

    const { value: nuevoEstado } = await Swal.fire({
        title: 'Cambiar estado de la cita',
        input: 'text',
        inputValue: cita.estado || '',
        inputLabel: 'Nuevo estado',
        inputAttributes: {
            maxlength: 10
        },
        showCancelButton: true,
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar'
    });

    if (!nuevoEstado || !nuevoEstado.trim()) return;

    try {
        await realizarPeticion(`/citas/${id}/estado`, {
            method: 'PATCH',
            body: JSON.stringify({
                estado: nuevoEstado.trim()
            })
        });

        Swal.fire('Actualizada', 'El estado de la cita fue cambiado.', 'success');
        cargarCitas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

function limpiarFormulario() {
    formulario.reset();
    idCita.value = '';

    btnGuardar.disabled = true;
    btnCancelar.classList.add('d-none');
}

btnCancelar.addEventListener('click', limpiarFormulario);

cargarCitas();
