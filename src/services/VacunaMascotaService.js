
const vacunaMascotaRepository = require('../repositories/VacunaMascotaRepository');
const VacunaMascota = require('../models/VacunaMascota');

const validarFecha = (fecha) => {
    if (typeof fecha !== 'string') return false;

    const coincidencia = fecha.match(
        /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/
    );

    if (!coincidencia) return false;

    const [, anio, mes, dia, hora, minuto, segundo] = coincidencia;

    const fechaValidada = new Date(
        Number(anio),
        Number(mes) - 1,
        Number(dia),
        Number(hora),
        Number(minuto),
        Number(segundo)
    );

    return (
        fechaValidada.getFullYear() === Number(anio) &&
        fechaValidada.getMonth() === Number(mes) - 1 &&
        fechaValidada.getDate() === Number(dia) &&
        fechaValidada.getHours() === Number(hora) &&
        fechaValidada.getMinutes() === Number(minuto) &&
        fechaValidada.getSeconds() === Number(segundo)
    );
};

const validarDatos = async (datos) => {
    const {
        fechaAplicacion,
        dosis,
        observaciones,
        idMascota,
        idVacunas
    } = datos;

    if (!fechaAplicacion || !validarFecha(fechaAplicacion)) {
        throw new Error(
            'La fecha debe tener el formato AAAA-MM-DD HH:mm:ss'
        );
    }

    if (
        dosis === undefined ||
        dosis === null ||
        !Number.isInteger(Number(dosis)) ||
        Number(dosis) <= 0
    ) {
        throw new Error('La dosis debe ser un número entero positivo');
    }

    if (
        observaciones !== undefined &&
        observaciones !== null &&
        (typeof observaciones !== 'string' || observaciones.length > 300)
    ) {
        throw new Error('Las observaciones no pueden superar los 300 caracteres');
    }

    if (!Number.isInteger(Number(idMascota)) || Number(idMascota) <= 0) {
        throw new Error('El ID de la mascota no es válido');
    }

    if (!Number.isInteger(Number(idVacunas)) || Number(idVacunas) <= 0) {
        throw new Error('El ID de la vacuna no es válido');
    }

    const mascota = await vacunaMascotaRepository.obtenerMascotaPorId(
        Number(idMascota)
    );

    if (!mascota) {
        throw new Error('La mascota no existe');
    }

    const vacuna = await vacunaMascotaRepository.obtenerVacunaPorId(
        Number(idVacunas)
    );

    if (!vacuna) {
        throw new Error('La vacuna no existe');
    }

    return new VacunaMascota(
        fechaAplicacion,
        Number(dosis),
        observaciones || null,
        Number(idMascota),
        Number(idVacunas)
    );
};

const crearAplicacion = async (datos) => {
    const aplicacion = await validarDatos(datos);
    return await vacunaMascotaRepository.crearAplicacion(aplicacion);
};

const listarAplicaciones = async () => {
    return await vacunaMascotaRepository.obtenerAplicaciones();
};

const buscarAplicacion = async (idAplicacion) => {
    const aplicacion = await vacunaMascotaRepository.obtenerAplicacionPorId(
        idAplicacion
    );

    if (!aplicacion) {
        throw new Error('Registro de aplicación no encontrado');
    }

    return aplicacion;
};

const listarAplicacionesDeCliente = async (idUsuario) => {
    return await vacunaMascotaRepository.obtenerAplicacionesDeCliente(idUsuario);
};

const buscarAplicacionDeCliente = async (idAplicacion, idUsuario) => {
    const aplicacion =
        await vacunaMascotaRepository.verificarAplicacionCliente(
            idAplicacion,
            idUsuario
        );

    if (!aplicacion) {
        throw new Error(
            'El registro no existe o no pertenece a tus mascotas'
        );
    }

    return await vacunaMascotaRepository.obtenerAplicacionPorId(idAplicacion);
};

const actualizarAplicacion = async (idAplicacion, datos) => {
    await buscarAplicacion(idAplicacion);

    const aplicacion = await validarDatos(datos);

    return await vacunaMascotaRepository.actualizarAplicacion(
        idAplicacion,
        aplicacion
    );
};

const eliminarAplicacion = async (idAplicacion) => {
    await buscarAplicacion(idAplicacion);

    return await vacunaMascotaRepository.eliminarAplicacion(idAplicacion);
};

module.exports = {
    crearAplicacion,
    listarAplicaciones,
    buscarAplicacion,
    listarAplicacionesDeCliente,
    buscarAplicacionDeCliente,
    actualizarAplicacion,
    eliminarAplicacion
};
