const formulario = document.getElementById('formularioVacuna');
const tabla = document.getElementById('tablaVacunas');

const formularioAplicacion = document.getElementById('formularioAplicacion');
const idVacunaAplicada = document.getElementById('idVacunaAplicada');
const dosis = document.getElementById('dosis');
const fechaAplicacionMascota = document.getElementById('fechaAplicacionMascota');
const observacionesAplicacion = document.getElementById('observacionesAplicacion');

const idVacuna = document.getElementById('idVacuna');
const idMascota = document.getElementById('idMascota');
const nombre = document.getElementById('nombre');
const descripcion = document.getElementById('descripcion');
const fechaAplicacion = document.getElementById('fechaAplicacion');

const tituloFormulario = document.getElementById('tituloFormulario');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');

let vacunas = [];

async function cargarVacunas() {
    try {
        const resultado = await realizarPeticion('/vacunas');

        vacunas = Array.isArray(resultado)
            ? resultado
            : resultado.vacunas || resultado.data || [];

        tabla.innerHTML = '';

        if (vacunas.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="5" class="text-center">
                        No hay vacunas registradas.
                    </td>
                </tr>`;
            return;
        }

        vacunas.forEach(vacuna => {
            const fila = document.createElement('tr');

            const valores = [
                vacuna.id_vacunas,
                vacuna.nombre,
                vacuna.descripcion,
                vacuna.fecha_aplicacion
            ];

            valores.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            const celdaAcciones = document.createElement('td');

            const botonEditar = document.createElement('button');
            botonEditar.className = 'btn btn-warning btn-sm me-1 mb-1';
            botonEditar.textContent = 'Editar';
            botonEditar.addEventListener('click', () => {
                editarVacuna(vacuna.id_vacunas);
            });

            const botonEliminar = document.createElement('button');
            botonEliminar.className = 'btn btn-danger btn-sm mb-1';
            botonEliminar.textContent = 'Eliminar';
            botonEliminar.addEventListener('click', () => {
                eliminarVacuna(vacuna.id_vacunas);
            });

            celdaAcciones.append(botonEditar, botonEliminar);
            fila.appendChild(celdaAcciones);
            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tabla.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger">
                    No fue posible cargar las vacunas.
                </td>
            </tr>`;

        Swal.fire('Error', error.message, 'error');
    }
}

formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        nombre: nombre.value.trim(),
        descripcion: descripcion.value.trim(),
        idMascota: Number(idMascota.value),
        fecha_aplicacion: fechaAplicacion ? (fechaAplicacion.value || null) : null
    };

    try {
        if (idVacuna.value) {
            await realizarPeticion(`/vacunas/${idVacuna.value}`, {
                method: 'PUT',
                body: JSON.stringify(datos)
            });

            await Swal.fire(
                'Actualizada',
                'La vacuna se actualizó correctamente.',
                'success'
            );

        } else {
            await realizarPeticion('/vacunas', {
                method: 'POST',
                body: JSON.stringify(datos)
            });

            await Swal.fire(
                'Registrada',
                'La vacuna se registró correctamente.',
                'success'
            );
        }

        limpiarFormulario();
        cargarVacunas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});

async function editarVacuna(id) {
    try {
        const resultado = await realizarPeticion(`/vacunas/${id}`);

        const vacuna = resultado.vacuna || resultado.data || resultado;

        idVacuna.value = vacuna.id_vacunas;
        idMascota.value = vacuna.id_mascota || '';
        nombre.value = vacuna.nombre || '';
        descripcion.value = vacuna.descripcion || '';

        if (fechaAplicacion) {
            fechaAplicacion.value = vacuna.fecha_aplicacion
                ? String(vacuna.fecha_aplicacion).substring(0, 10)
                : '';
        }

        tituloFormulario.textContent = 'Editar vacuna';
        btnGuardar.textContent = 'Guardar cambios';
        btnCancelar.classList.remove('d-none');

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

async function eliminarVacuna(id) {
    const confirmacion = await Swal.fire({
        title: '¿Eliminar vacuna?',
        text: 'Esta acción no se puede deshacer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        await realizarPeticion(`/vacunas/${id}`, {
            method: 'DELETE'
        });

        await Swal.fire(
            'Eliminada',
            'La vacuna se eliminó correctamente.',
            'success'
        );

        cargarVacunas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

function limpiarFormulario() {
    formulario.reset();
    idVacuna.value = '';

    tituloFormulario.textContent = 'Registrar vacuna';
    btnGuardar.textContent = 'Registrar vacuna';
    btnCancelar.classList.add('d-none');
}

const idMascotaAplicacion = document.getElementById('idMascotaAplicacion');

formularioAplicacion.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        idMascota: Number(idMascotaAplicacion.value),
        idVacunas: Number(idVacunaAplicada.value),
        dosis: Number(dosis.value),
        observaciones: observacionesAplicacion.value.trim(),
        fechaAplicacion: fechaAplicacionMascota.value
            ? `${fechaAplicacionMascota.value} 00:00:00`
            : ''
    };

    try {
        await realizarPeticion('/vacunas-mascotas', {
            method: 'POST',
            body: JSON.stringify(datos)
        });

        await Swal.fire(
            'Aplicación registrada',
            'La vacuna fue asociada correctamente a la mascota.',
            'success'
        );

        formularioAplicacion.reset();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});





btnCancelar.addEventListener('click', limpiarFormulario);

cargarVacunas();
