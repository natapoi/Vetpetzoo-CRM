
const tabla = document.getElementById('tablaHistoriales');

let historiales = [];

async function cargarHistoriales() {
    try {
        const resultado = await realizarPeticion('/historial-clinico');

        historiales = Array.isArray(resultado)
            ? resultado
            : resultado.historiales || resultado.data || [];

        tabla.innerHTML = '';

        if (historiales.length === 0) {
            tabla.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No hay historiales clínicos registrados.
                    </td>
                </tr>`;
            return;
        }

        historiales.forEach(historial => {
            const fila = document.createElement('tr');

            const valores = [
                historial.id_historial_clinico,
                historial.fecha,
                historial.nombre_mascota || historial.id_mascota,
                historial.nombre_veterinario || historial.id_veterinario,
                historial.diagnostico
            ];

            valores.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            const celdaAcciones = document.createElement('td');
            const boton = document.createElement('button');

            boton.className = 'btn btn-info btn-sm';
            boton.textContent = 'Ver detalles';

            boton.addEventListener('click', () => {
                verHistorial(historial.id_historial_clinico);
            });

            celdaAcciones.appendChild(boton);
            fila.appendChild(celdaAcciones);

            tabla.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tabla.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    No fue posible cargar los historiales clínicos.
                </td>
            </tr>`;

        Swal.fire('Error', error.message, 'error');
    }
}

async function verHistorial(id) {
    try {
        const resultado = await realizarPeticion(`/historial-clinico/${id}`);

        const historial = resultado.historial || resultado.data || resultado;

        Swal.fire({
            title: 'Detalle del historial clínico',
            html: `
                <div class="text-start">
                    <p><strong>ID:</strong> ${historial.id_historial_clinico ?? ''}</p>
                    <p><strong>Fecha:</strong> ${historial.fecha ?? ''}</p>
                    <p><strong>Mascota:</strong> ${historial.nombre_mascota ?? historial.id_mascota ?? ''}</p>
                    <p><strong>Veterinario:</strong> ${historial.nombre_veterinario ?? historial.id_veterinario ?? ''}</p>
                    <hr>
                    <p><strong>Diagnóstico:</strong></p>
                    <p>${historial.diagnostico ?? 'Sin información'}</p>
                    <p><strong>Tratamiento:</strong></p>
                    <p>${historial.tratamiento ?? 'Sin información'}</p>
                    <p><strong>Observaciones:</strong></p>
                    <p>${historial.observaciones ?? 'Sin observaciones'}</p>
                </div>
            `,
            confirmButtonText: 'Cerrar'
        });

    } catch (error) {
        Swal.fire('Error', error.message, 'error');
    }
}

cargarHistoriales();
