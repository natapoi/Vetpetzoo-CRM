
const formHistorial = document.getElementById('formHistorial');
const btnGuardar = document.getElementById('btnGuardar');

// Establecer la fecha actual
document.getElementById('fecha').value =
    new Date().toLocaleDateString('en-CA');

formHistorial.addEventListener('submit', async (e) => {
    e.preventDefault();

    const datos = {
        idMascota: Number(document.getElementById('idMascota').value),
        fecha: document.getElementById('fecha').value,
        diagnostico: document.getElementById('diagnostico').value.trim(),
        tratamiento: document.getElementById('tratamiento').value.trim(),
        observaciones: document.getElementById('observaciones').value.trim()
    };

    if (!datos.idMascota || datos.idMascota <= 0) {
        Swal.fire('Atención', 'Ingresa un ID de mascota válido.', 'warning');
        return;
    }

    try {
        btnGuardar.disabled = true;
        btnGuardar.textContent = 'Guardando...';

        const respuesta = await realizarPeticion('/historial-clinico', {
            method: 'POST',
            body: JSON.stringify(datos)
        });

        await Swal.fire({
            icon: 'success',
            title: 'Historial registrado',
            text: `${respuesta.mensaje}. ID del historial: ${respuesta.id_historial_clinico}`
        });

        formHistorial.reset();

        document.getElementById('fecha').value =
            new Date().toLocaleDateString('en-CA');

    } catch (error) {
        console.error('Error al registrar historial:', error);

        Swal.fire(
            'Error',
            error.message || 'No fue posible registrar el historial clínico.',
            'error'
        );

    } finally {
        btnGuardar.disabled = false;
        btnGuardar.textContent = 'Guardar historial';
    }
});
