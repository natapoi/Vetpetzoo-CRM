
const tablaMascotas = document.getElementById('tablaMascotas');
const btnActualizar = document.getElementById('btnActualizar');

async function cargarMisMascotas() {
    try {
        const resultado = await realizarPeticion('/mis-mascotas');

        const mascotas = Array.isArray(resultado)
            ? resultado
            : resultado.mascotas || resultado.data || [];

        tablaMascotas.innerHTML = '';

        if (mascotas.length === 0) {
            tablaMascotas.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No tienes mascotas registradas.
                    </td>
                </tr>
            `;
            return;
        }

        mascotas.forEach(mascota => {
            const fila = document.createElement('tr');

            const datos = [
                mascota.id_mascota,
                mascota.nombre,
                mascota.especie,
                mascota.raza,
                mascota.edad,
                mascota.peso
            ];

            datos.forEach(valor => {
                const celda = document.createElement('td');
                celda.textContent = valor ?? '';
                fila.appendChild(celda);
            });

            tablaMascotas.appendChild(fila);
        });

    } catch (error) {
        console.error(error);

        tablaMascotas.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    No fue posible cargar tus mascotas.
                </td>
            </tr>
        `;

        Swal.fire('Error', error.message, 'error');
    }
}

btnActualizar.addEventListener('click', cargarMisMascotas);

cargarMisMascotas();
