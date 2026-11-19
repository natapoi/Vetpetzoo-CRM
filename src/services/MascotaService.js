
const mascotaRepository = require('../repositories/MascotaRepository');

const validarDatos = (datos) => {
    const { nombre, especie, edad, peso } = datos;

    if (!nombre || !nombre.trim()) {
        throw new Error('El nombre de la mascota es obligatorio');
    }

    if (!especie || !especie.trim()) {
        throw new Error('La especie de la mascota es obligatoria');
    }

    if (nombre.length > 100) {
        throw new Error('El nombre no puede superar los 100 caracteres');
    }

    if (especie.length > 20) {
        throw new Error('La especie no puede superar los 20 caracteres');
    }

    if (datos.raza && datos.raza.length > 20) {
        throw new Error('La raza no puede superar los 20 caracteres');
    }

    if (edad !== undefined && edad !== null &&
        (!Number.isInteger(Number(edad)) || Number(edad) < 0)) {
        throw new Error('La edad debe ser un número entero igual o mayor a cero');
    }

    if (peso !== undefined && peso !== null &&
        (!Number.isFinite(Number(peso)) || Number(peso) <= 0)) {
        throw new Error('El peso debe ser un número mayor a cero');
    }
};

const registrarMascota = async (datos) => {
    validarDatos(datos);

    if (!datos.id_cliente) {
        throw new Error('Debe seleccionar un cliente para la mascota');
    }

    const cliente = await mascotaRepository.obtenerClientePorId(
        datos.id_cliente
    );

    if (!cliente) {
        throw new Error('El cliente indicado no existe');
    }

    return await mascotaRepository.crearMascota(datos);
};

const listarMascotas = async () => {
    return await mascotaRepository.obtenerMascotas();
};

const buscarMascota = async (id_mascota) => {
    const mascota = await mascotaRepository.obtenerMascotaPorId(id_mascota);

    if (!mascota) {
        throw new Error('Mascota no encontrada');
    }

    return mascota;
};

const listarMisMascotas = async (id_usuario) => {
    const cliente = await mascotaRepository.obtenerClientePorUsuario(id_usuario);

    if (!cliente) {
        throw new Error('No existe un perfil de cliente asociado a este usuario');
    }

    return await mascotaRepository.obtenerMascotasDeCliente(id_usuario);
};

const buscarMiMascota = async (id_mascota, id_usuario) => {
    const mascota = await mascotaRepository.obtenerMascotaDeCliente(
        id_mascota,
        id_usuario
    );

    if (!mascota) {
        throw new Error('La mascota no existe o no pertenece a este cliente');
    }

    return mascota;
};

const modificarMascota = async (id_mascota, datos) => {
    validarDatos(datos);

    await buscarMascota(id_mascota);

    return await mascotaRepository.actualizarMascota(id_mascota, datos);
};

const eliminarMascota = async (id_mascota) => {
    await buscarMascota(id_mascota);

    return await mascotaRepository.eliminarMascota(id_mascota);
};

module.exports = {
    registrarMascota,
    listarMascotas,
    buscarMascota,
    listarMisMascotas,
    buscarMiMascota,
    modificarMascota,
    eliminarMascota
};
