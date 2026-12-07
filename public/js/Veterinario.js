
const formulario = document.getElementById('formularioVeterinario');
const tabla = document.getElementById('tablaVeterinarios');

const idVeterinario = document.getElementById('idVeterinario');
const idUsuario = document.getElementById('idUsuario');
const especialidad = document.getElementById('especialidad');
const tarjetaProfesional = document.getElementById('tarjetaProfesional');

const tituloFormulario = document.getElementById('tituloFormulario');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');

let veterinarios = [];

async function cargarVeterinarios() {
    try {
        const resultado = await realizarPeticion('/veterinarios');

        veterinarios = Array.isArray(resultado)
            ? resultado
            : resultado.veterinarios || resultado.data || [];

        tabla.innerHTML = '';

        if (veterinarios.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">
                        No hay veterinarios registrados.
                    </td>
                </tr>`;
            return;
        }

        veterinarios.forEach(veterinario => {
            const fila = document.createElement('tr');

            const nombreUsuario = veterinario.nombre
                ? `${veterinario.nombre} ${veterinario.apellido || ''}`
                : `Usuario ${veterinario.id_usuario}`;

            fila.innerHTML = `
                <td>${veterinario.id_veterinario}</td>
                <td>${nombreUsuario}</td>
                <td>${veterinario.especialidad || ''}</td>
                <td>${veterinario.tarjeta_profesional || ''}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-1"
                        onclick="editarVeterinario(${veterinario.id_veterinario})">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="eliminarVeterinario(${veterinario.id_veterinario})">
                        Eliminar
                    </button>
                </td>
            `;

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error(error);
        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    No fue posible cargar los veterinarios.
                </td>
            </tr>`;
        Swal.fire('Error', error.message, 'error');
    }
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        id_usuario: Number(idUsuario.value),
        especialidad: especialidad.value.trim(),
        tarjetaProfesional: tarjetaProfesional.value.trim()
    };

    try {
        if (idVeterinario.value) {
            await realizarPeticion(`/veterinarios/${idVeterinario.value}`, {
                method: 'PUT',
                body: JSON.stringify(datos)
            });

            Swal.fire('Actualizado', 'Veterinario actualizado correctamente.', 'success');
        } else {
            await realizarPeticion('/veterinarios', {
                method: 'POST',
                body: JSON.stringify(datos)
            });

            Swal.fire('Registrado', 'Veterinario registrado correctamente.', 'success');
        }

        limpiarFormulario();
        cargarVeterinarios();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});

async function editarVeterinario(id) {
    try {
        const resultado = await realizarPeticion(`/veterinarios/${id}`);

        const veterinario = resultado.veterinario || resultado.data || resultado;

        idVeterinario.value = veterinario.id_veterinario;
        idUsuario.value = veterinario.id_usuario;
        especialidad.value = veterinario.especialidad || '';
        tarjetaProfesional.value = veterinario.tarjeta_profesional || '';

        tituloFormulario.textContent = 'Editar veterinario';
        btnGuardar.textContent = 'Guardar cambios';
        btnCancelar.classList.remove('d-none');

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

async function eliminarVeterinario(id) {
    const confirmacion = await Swal.fire({
        title: '¿Eliminar veterinario?',
        text: 'Esta acción no se puede deshacer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        await realizarPeticion(`/veterinarios/${id}`, {
            method: 'DELETE'
        });

        Swal.fire('Eliminado', 'Veterinario eliminado correctamente.', 'success');
        cargarVeterinarios();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

function limpiarFormulario() {
    formulario.reset();
    idVeterinario.value = '';

    tituloFormulario.textContent = 'Registrar veterinario';
    btnGuardar.textContent = 'Registrar veterinario';
    btnCancelar.classList.add('d-none');
}

btnCancelar.addEventListener('click', limpiarFormulario);

cargarVeterinarios();
