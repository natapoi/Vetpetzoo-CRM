
const tablaMascotas = document.getElementById('tablaMascotas');
const formularioMascota = document.getElementById('formularioMascota');

// LISTAR MASCOTAS
async function cargarMascotas() {
    try {
        const resultado = await realizarPeticion('/mascotas');

        const mascotas = Array.isArray(resultado)
            ? resultado
            : resultado.mascotas || resultado.data || [];

        tablaMascotas.innerHTML = '';

        if (!mascotas.length) {
            tablaMascotas.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center">
                        No hay mascotas registradas.
                    </td>
                </tr>`;
            return;
        }

        mascotas.forEach(mascota => {
            const fila = document.createElement('tr');

            const valores = [
                mascota.id_mascota,
                mascota.nombre,
                mascota.especie,
                mascota.raza || 'No especificada',
                mascota.edad ?? 'No especificada',
                mascota.peso ?? 'No especificado',
                mascota.nombre_cliente ||
                    mascota.cliente_nombre ||
                    mascota.id_cliente
            ];

            valores.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            const acciones = document.createElement('td');

            const botonEditar = document.createElement('button');
            botonEditar.textContent = 'Editar';
            botonEditar.className = 'btn btn-sm btn-warning me-1';
            botonEditar.addEventListener('click', () => {
                editarMascota(mascota.id_mascota);
            });

            const botonEliminar = document.createElement('button');
            botonEliminar.textContent = 'Eliminar';
            botonEliminar.className = 'btn btn-sm btn-danger';
            botonEliminar.addEventListener('click', () => {
                eliminarMascota(mascota.id_mascota);
            });

            acciones.append(botonEditar, botonEliminar);
            fila.appendChild(acciones);

            tablaMascotas.appendChild(fila);
        });

    } catch (error) {
        tablaMascotas.innerHTML = `
            <tr>
                <td colspan="8" class="text-center text-danger">
                    ${error.message}
                </td>
            </tr>`;
    }
}

// MOSTRAR FORMULARIO
function mostrarFormulario() {
    formularioMascota.reset();

    document.getElementById('idMascota').value = '';
    document.getElementById('tituloFormulario').textContent =
        'Registrar mascota';

    document.getElementById('btnGuardar').textContent =
        'Guardar mascota';

    document.getElementById('formularioContenedor').style.display = 'block';
}

// OCULTAR FORMULARIO
function ocultarFormulario() {
    document.getElementById('formularioContenedor').style.display = 'none';
    formularioMascota.reset();
}

// REGISTRAR O EDITAR MASCOTA
formularioMascota.addEventListener('submit', async (event) => {
    event.preventDefault();

    const idMascota = document.getElementById('idMascota').value;

    const datosMascota = {
        nombre: document.getElementById('nombre').value.trim(),
        especie: document.getElementById('especie').value,
        raza: document.getElementById('raza').value.trim(),
        edad: Number(document.getElementById('edad').value),
        peso: Number(document.getElementById('peso').value),
        id_cliente: Number(document.getElementById('idCliente').value)
    };

    try {
        const resultado = await realizarPeticion(
            idMascota ? `/mascotas/${idMascota}` : '/mascotas',
            {
                method: idMascota ? 'PUT' : 'POST',
                body: JSON.stringify(datosMascota)
            }
        );

        await Swal.fire({
            icon: 'success',
            title: idMascota ? 'Mascota actualizada' : 'Mascota registrada',
            text: resultado.message || resultado.mensaje ||
                'Operación realizada correctamente.'
        });

        ocultarFormulario();
        cargarMascotas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
});

// CONSULTAR Y CARGAR DATOS PARA EDITAR
async function editarMascota(idMascota) {
    try {
        const resultado = await realizarPeticion(`/mascotas/${idMascota}`);

        const mascota = resultado.mascota || resultado.data || resultado;

        document.getElementById('idMascota').value = mascota.id_mascota;
        document.getElementById('nombre').value = mascota.nombre;
        document.getElementById('especie').value = mascota.especie;
        document.getElementById('raza').value = mascota.raza || '';
        document.getElementById('edad').value = mascota.edad ?? '';
        document.getElementById('peso').value = mascota.peso ?? '';
        document.getElementById('idCliente').value = mascota.id_cliente;

        document.getElementById('tituloFormulario').textContent =
            'Editar mascota';

        document.getElementById('btnGuardar').textContent =
            'Actualizar mascota';

        document.getElementById('formularioContenedor').style.display = 'block';

        window.scrollTo({ top: 0, behavior: 'smooth' });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

// ELIMINAR MASCOTA
async function eliminarMascota(idMascota) {
    const confirmacion = await Swal.fire({
        title: '¿Eliminar mascota?',
        text: 'Esta acción no se puede deshacer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    });

    if (!confirmacion.isConfirmed) return;

    try {
        const resultado = await realizarPeticion(
            `/mascotas/${idMascota}`,
            { method: 'DELETE' }
        );

        await Swal.fire(
            'Mascota eliminada',
            resultado.message || resultado.mensaje ||
                'La mascota fue eliminada correctamente.',
            'success'
        );

        cargarMascotas();

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

// CARGAR AL ABRIR LA PÁGINA
cargarMascotas();
