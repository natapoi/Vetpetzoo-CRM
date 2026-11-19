
const historialRepository =
    require('../repositories/HistorialClinicoRepository');

const validarDatos = (datos) => {
    if (!datos.fecha ||
        !/^\d{4}-\d{2}-\d{2}$/.test(datos.fecha) ||
        Number.isNaN(Date.parse(datos.fecha))) {
        throw new Error('La fecha no es válida');
    }

    if (!datos.diagnostico || !datos.diagnostico.trim()) {
        throw new Error('El diagnóstico es obligatorio');
    }

    if (!datos.tratamiento || !datos.tratamiento.trim()) {
        throw new Error('El tratamiento es obligatorio');
    }

    if (datos.diagnostico.length > 500) {
        throw new Error('El diagnóstico no puede superar los 500 caracteres');
    }

    if (datos.tratamiento.length > 500) {
        throw new Error('El tratamiento no puede superar los 500 caracteres');
    }

    if (datos.observaciones && datos.observaciones.length > 300) {
        throw new Error('Las observaciones no pueden superar los 300 caracteres');
    }
};

const registrarHistorial = async (datos, idUsuarioVeterinario) => {
    validarDatos(datos);

    if (!datos.idMascota) {
        throw new Error('Debe seleccionar una mascota');
    }

    const veterinario =
        await historialRepository.obtenerVeterinarioPorUsuario(
            idUsuarioVeterinario
        );

    if (!veterinario) {
        throw new Error('No existe un perfil de veterinario asociado');
    }

    const mascota =
        await historialRepository.obtenerMascotaConCliente(datos.idMascota);

    if (!mascota) {
        throw new Error('La mascota seleccionada no existe');
    }

    const historial = {
        ...datos,
        idUsuario: mascota.id_usuario,
        idVeterinario: veterinario.id_veterinario,
        idMascota: mascota.id_mascota
    };

    return await historialRepository.crearHistorial(historial);
};

const listarHistoriales = async () => {
    return await historialRepository.obtenerHistoriales();
};

const buscarHistorial = async (idHistorial) => {
    const historial =
        await historialRepository.obtenerHistorialPorId(idHistorial);

    if (!historial) {
        throw new Error('Historial clínico no encontrado');
    }

    return historial;
};

const listarMisHistoriales = async (idUsuario) => {
    return await historialRepository.obtenerHistorialesDeCliente(idUsuario);
};

const listarHistorialesDeMascota = async (idMascota) => {
    const mascota =
        await historialRepository.obtenerMascotaConCliente(idMascota);

    if (!mascota) {
        throw new Error('La mascota no existe');
    }

    return await historialRepository.obtenerHistorialesDeMascota(idMascota);
};

const modificarHistorial = async (idHistorial, datos, idUsuarioVeterinario) => {
    validarDatos(datos);

    const historial = await buscarHistorial(idHistorial);

    const veterinario =
        await historialRepository.obtenerVeterinarioPorUsuario(
            idUsuarioVeterinario
        );

    if (!veterinario ||
        Number(historial.id_veterinario) !== Number(veterinario.id_veterinario)) {
        throw new Error('No tienes permiso para modificar este historial');
    }

    return await historialRepository.actualizarHistorial(
        idHistorial,
        datos
    );
};

module.exports = {
    registrarHistorial,
    listarHistoriales,
    buscarHistorial,
    listarMisHistoriales,
    listarHistorialesDeMascota,
    modificarHistorial
};
