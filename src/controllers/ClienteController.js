const clienteService =
    require('../services/ClienteService');

const registrarCliente = async (req, res) => {
    try {
        const resultado =
            await clienteService.registrarCliente(req.body);

        res.status(201).json({
            mensaje: 'Cliente registrado correctamente',
            idCliente: resultado.insertId
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

const listarClientes = async (req, res) => {
    try {
        const clientes =
            await clienteService.listarClientes();

        res.status(200).json(clientes);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: 'Error al consultar los clientes'
        });
    }
};

const buscarCliente = async (req, res) => {
    try {
        const cliente =
            await clienteService.buscarCliente(req.params.id);

        res.status(200).json(cliente);

    } catch (error) {
        res.status(404).json({
            mensaje: error.message
        });
    }
};

const modificarCliente = async (req, res) => {
    try {
        await clienteService.modificarCliente(
            req.params.id,
            req.body
        );

        res.status(200).json({
            mensaje: 'Cliente actualizado correctamente'
        });

    } catch (error) {
        res.status(400).json({
            mensaje: error.message
        });
    }
};

module.exports = {
    registrarCliente,
    listarClientes,
    buscarCliente,
    modificarCliente
};