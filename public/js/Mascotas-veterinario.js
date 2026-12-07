
const tablaMascotas = document.getElementById('tablaMascotas');
const btnActualizar = document.getElementById('btnActualizar');

async function cargarMascotas() {
    try {
        const resultado = await realizarPeticion('/citas-veterinario');

        const citas = Array.isArray(resultado)
            ? resultado
            : resultado.citas || resultado.data || [];

        const mascotasUnicas = new Map();

        citas.forEach(cita => {
            const idMascota = cita.id_mascota;

            if (idMascota === undefined || idMascota === null) {
                return;
            }

            if (!mascotasUnicas.has(String(idMascota))) {
                mascotasUnicas.set(String(idMascota), {
                    id_mascota: idMascota,
                    nombre: cita.nombre_mascota || 'No disponible',
                    especie: cita.especie || 'No disponible',
                    raza: cita.raza || 'No disponible',
                    edad: cita.edad ?? 'No disponible',
                    peso: cita.peso ?? 'No disponible'
                });
            }
        });

        tablaMascotas.innerHTML = '';

        const mascotas = Array.from(mascotasUnicas.values());

        if (mascotas.length === 0) {
            tablaMascotas.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center">
                        No tienes mascotas asociadas a tus citas.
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
                celda.textContent = valor;
                fila.appendChild(celda);
            });

            tablaMascotas.appendChild(fila);
        });

    } catch (error) {
        console.error('Error al cargar mascotas:', error);

        tablaMascotas.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-danger">
                    No fue posible cargar las mascotas.
                </td>
            </tr>
        `;

        Swal.fire('Error', error.message, 'error');
    }
}

btnActualizar.addEventListener('click', cargarMascotas);

cargarMascotas();
