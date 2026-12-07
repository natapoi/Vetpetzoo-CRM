
const tablaHistoriales = document.getElementById('tablaHistoriales');
const btnActualizar = document.getElementById('btnActualizar');

async function cargarMisHistoriales() {
    try {
        const resultado = await realizarPeticion('/mi-historial-clinico');

        const historiales = Array.isArray(resultado)
            ? resultado
            : resultado.historiales || resultado.data || [];

        tablaHistoriales.innerHTML = '';

        if (historiales.length === 0) {
            tablaHistoriales.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        Todavía no tienes historiales clínicos registrados.
                    </td>
                </tr>
            `;
            return;
        }

        historiales.forEach(historial => {
            const fila = document.createElement('tr');

            const datos = [
                historial.id_historial_clinico,
                historial.fecha,
                historial.nombre_mascota || historial.id_mascota,
                historial.diagnostico,
                historial.tratamiento,
                historial.observaciones || 'Sin observaciones'
            ];

            datos.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            tablaHistoriales.appendChild(fila);
        });

    } catch (error) {
        console.error('Error al consultar historiales:', error);

        tablaHistoriales.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    No fue posible cargar los historiales clínicos.
                </td>
            </tr>
        `;

        Swal.fire('Error', error.message, 'error');
    }
}

btnActualizar.addEventListener('click', cargarMisHistoriales);

cargarMisHistoriales();
