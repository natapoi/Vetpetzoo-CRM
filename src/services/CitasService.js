
const citaRepository = require('../repositories/CitasRepository');

const estadosPermitidos = [
    'PENDIENTE',
    'CONFIRMADA',
    'CANCELADA',
    'ATENDIDA'
];

const validarDatos = (datos) => {
    if (!datos.fecha) {
        throw new Error('La fecha de la cita es obligatoria');
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(datos.fecha) ||
        Number.isNaN(Date.parse(datos.fecha))) {
        throw new Error('La fecha no tiene un formato válido');
    }

    if (!datos.hora ||
        !/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(datos.hora)) {
        throw new Error('La hora debe tener un formato válido');
    }

    if (!datos.motivo || !datos.motivo.trim()) {
        throw new Error('El motivo de la cita es obligatorio');
    }

    if (datos.motivo.length > 200) {
        throw new Error('El motivo no puede superar los 200 caracteres');
    }

    if (!datos.idVeterinario || !datos.idMascota) {
        throw new Error('Debe seleccionar un veterinario y una mascota');
    }
};


const validarRelaciones = async (datos, idUsuario) => {
    const usuario = await citaRepository.obtenerUsuarioPorId(idUsuario);

    if (!usuario || usuario.rol !== 'CLIENTE') {
        throw new Error('El usuario no tiene un perfil de cliente válido');
    }

    const veterinario = await citaRepository.obtenerVeterinarioPorId(
        datos.idVeterinario
    );

    if (!veterinario) {
        throw new Error('El veterinario seleccionado no existe');
    }

    const usuarioVeterinario = await citaRepository.obtenerUsuarioPorId(
        veterinario.id_usuario
    );

    if (!usuarioVeterinario || usuarioVeterinario.rol !== 'VETERINARIO') {
        throw new Error('El perfil seleccionado no corresponde a un veterinario válido');
    }

    const mascota = await citaRepository.verificarMascotaCliente(
        datos.idMascota,
        idUsuario
    );

    if (!mascota) {
        throw new Error('La mascota no existe o no pertenece a este cliente');
    }
};


const registrarCita = async (datos, idUsuario) => {
    validarDatos(datos);

    await validarRelaciones(datos, idUsuario);

    return await citaRepository.crearCita({
        ...datos,
        idUsuario,
        estado: 'PENDIENTE'
    });
};

const listarCitas = async () => {
    return await citaRepository.obtenerCitas();
};

const buscarCita = async (idCita) => {
    const cita = await citaRepository.obtenerCitaPorId(idCita);

    if (!cita) {
        throw new Error('Cita no encontrada');
    }

    return cita;
};

const listarMisCitas = async (idUsuario) => {
    return await citaRepository.obtenerCitasDeCliente(idUsuario);
};

const listarCitasVeterinario = async (idUsuario) => {
    return await citaRepository.obtenerCitasDeVeterinario(idUsuario);
};


const modificarCita = async (idCita, datos) => {
    validarDatos(datos);

    const cita = await buscarCita(idCita);

    if (cita.estado === 'CANCELADA' || cita.estado === 'ATENDIDA') {
        throw new Error('No se puede modificar una cita cancelada o atendida');
    }

    await validarRelaciones(datos, cita.id_usuario);

    return await citaRepository.actualizarCita(idCita, {
        fecha: datos.fecha,
        hora: datos.hora,
        motivo: datos.motivo,
        idVeterinario: datos.idVeterinario,
        idMascota: datos.idMascota
    });
};


const cambiarEstadoCita = async (idCita, estado) => {
    if (!estadosPermitidos.includes(estado)) {
        throw new Error('El estado indicado no es válido');
    }

    const cita = await buscarCita(idCita);

    if (cita.estado === 'CANCELADA' || cita.estado === 'ATENDIDA') {
        throw new Error('Esta cita ya tiene un estado final y no puede modificarse');
    }

    return await citaRepository.actualizarEstadoCita(idCita, estado);
};

const cancelarMiCita = async (idCita, idUsuario) => {
    const cita = await buscarCita(idCita);

    if (Number(cita.id_usuario) !== Number(idUsuario)) {
        throw new Error('Esta cita no pertenece a tu cuenta');
    }

    if (cita.estado === 'CANCELADA' || cita.estado === 'ATENDIDA') {
        throw new Error('La cita ya está cancelada o atendida');
    }

    return await citaRepository.actualizarEstadoCita(
        idCita,
        'CANCELADA'
    );
};

module.exports = {
    registrarCita,
    listarCitas,
    buscarCita,
    listarMisCitas,
    listarCitasVeterinario,
    modificarCita,
    cambiarEstadoCita,
    cancelarMiCita
};
