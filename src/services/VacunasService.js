
const vacunaRepository = require('../repositories/VacunasRepository');
const Vacuna = require('../models/Vacunas');


const crearVacuna = async (datos) => {
    const { nombre, descripcion,  idMascota } = datos;

    if (!nombre || !nombre.trim()) {
        throw new Error('El nombre de la vacuna es obligatorio');
    }

    if (nombre.trim().length > 20) {
        throw new Error('El nombre no puede superar los 20 caracteres');
    }

    if (!descripcion || !descripcion.trim()) {
        throw new Error('La descripción de la vacuna es obligatoria');
    }

    if (descripcion.trim().length > 500) {
        throw new Error('La descripción no puede superar los 500 caracteres');
    }

    if (!Number.isInteger(Number(idMascota)) || Number(idMascota) <= 0) {
        throw new Error('El ID de la mascota no es válido');
    }

    const mascota = await vacunaRepository.obtenerMascotaPorId(idMascota);

    if (!mascota) {
        throw new Error('La mascota no existe');
    }

    const vacuna = new Vacuna(
        nombre.trim(),
        descripcion.trim(),
        Number(idMascota)
    );

    return await vacunaRepository.crearVacuna(vacuna);
};


const listarVacunas = async () => {
    return await vacunaRepository.obtenerVacunas();
};

const buscarVacuna = async (idVacuna) => {
    const vacuna = await vacunaRepository.obtenerVacunaPorId(idVacuna);

    if (!vacuna) {
        throw new Error('Vacuna no encontrada');
    }

    return vacuna;
};

const listarVacunasDeCliente = async (idUsuario) => {
    return await vacunaRepository.obtenerVacunasDeCliente(idUsuario);
};

const buscarVacunaDeCliente = async (idVacuna, idUsuario) => {
    const vacuna = await vacunaRepository.verificarVacunaMascota(
        idVacuna,
        idUsuario
    );

    if (!vacuna) {
        throw new Error('La vacuna no existe o no pertenece a tus mascotas');
    }

    return await vacunaRepository.obtenerVacunaPorId(idVacuna);
};


const actualizarVacuna = async (idVacuna, datos) => {
    await buscarVacuna(idVacuna);

    const { nombre, descripcion, idMascota } = datos;

    if (!nombre || !nombre.trim()) {
        throw new Error('El nombre de la vacuna es obligatorio');
    }

    if (nombre.trim().length > 20) {
        throw new Error('El nombre no puede superar los 20 caracteres');
    }

    if (!descripcion || !descripcion.trim()) {
        throw new Error('La descripción de la vacuna es obligatoria');
    }

    if (descripcion.trim().length > 500) {
        throw new Error('La descripción no puede superar los 500 caracteres');
    }

    if (!Number.isInteger(Number(idMascota)) || Number(idMascota) <= 0) {
        throw new Error('El ID de la mascota no es válido');
    }

    const mascota = await vacunaRepository.obtenerMascotaPorId(idMascota);

    if (!mascota) {
        throw new Error('La mascota no existe');
    }

    const vacuna = new Vacuna(
        nombre.trim(),
        descripcion.trim(),
        Number(idMascota)
    );

    return await vacunaRepository.actualizarVacuna(idVacuna, vacuna);
};


const eliminarVacuna = async (idVacuna) => {
    await buscarVacuna(idVacuna);
    return await vacunaRepository.eliminarVacuna(idVacuna);
};

module.exports = {
    crearVacuna,
    listarVacunas,
    buscarVacuna,
    listarVacunasDeCliente,
    buscarVacunaDeCliente,
    actualizarVacuna,
    eliminarVacuna
};
