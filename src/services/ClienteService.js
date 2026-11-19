const clienteRepository =
    require('../repositories/ClienteRepository');

const registrarCliente = async (datosCliente) => {

    const { id_usuario, direccion } = datosCliente;

    if (!id_usuario || !direccion) {
        throw new Error(
            'El usuario y la dirección son obligatorios'
        );
    }

    const usuario = await clienteRepository.obtenerUsuario(id_usuario);

    if (!usuario) {
        throw new Error('El usuario no existe');
    }

    if (usuario.rol !== 'CLIENTE') {
        throw new Error(
            'El usuario seleccionado no tiene el rol CLIENTE'
        );
    }

    const clienteExistente =
        await clienteRepository.obtenerClientePorUsuario(id_usuario);

    if (clienteExistente) {
        throw new Error(
            'Este usuario ya tiene un registro como cliente'
        );
    }

    return await clienteRepository.crearCliente(
        id_usuario,
        direccion
    );
};

const listarClientes = async () => {
    return await clienteRepository.obtenerClientes();
};

const buscarCliente = async (idCliente) => {
    const cliente =
        await clienteRepository.obtenerClientePorId(idCliente);

    if (!cliente) {
        throw new Error('Cliente no encontrado');
    }

    return cliente;
};

const modificarCliente = async (idCliente, datosCliente) => {

    if (!datosCliente.direccion) {
        throw new Error('La dirección es obligatoria');
    }

    const cliente =
        await clienteRepository.obtenerClientePorId(idCliente);

    if (!cliente) {
        throw new Error('Cliente no encontrado');
    }

    return await clienteRepository.actualizarCliente(
        idCliente,
        datosCliente.direccion
    );
};

module.exports = {
    registrarCliente,
    listarClientes,
    buscarCliente,
    modificarCliente
};