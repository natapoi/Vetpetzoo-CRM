const express = require('express');

const router = express.Router();

const clienteController =
    require('../controllers/ClienteController');

const verificarToken =
    require('../middlewares/authMiddleware');

const verificarRol =
    require('../middlewares/roleMiddleware');

// Registrar cliente
router.post(
    '/clientes',
    verificarToken,
    verificarRol('ADMIN'),
    clienteController.registrarCliente
);

// Listar clientes
router.get(
    '/clientes',
    verificarToken,
    verificarRol('ADMIN'),
    clienteController.listarClientes
);

// Buscar cliente por ID
router.get(
    '/clientes/:id',
    verificarToken,
    verificarRol('ADMIN'),
    clienteController.buscarCliente
);

// Actualizar cliente
router.put(
    '/clientes/:id',
    verificarToken,
    verificarRol('ADMIN'),
    clienteController.modificarCliente
);

module.exports = router;