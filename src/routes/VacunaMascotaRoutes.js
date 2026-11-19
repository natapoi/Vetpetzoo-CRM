
const express = require('express');
const router = express.Router();

const vacunaMascotaController = require('../controllers/VacunaMascotaController');
const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Administradores y veterinarios

router.post(
    '/vacunas-mascotas',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaMascotaController.crearAplicacion
);

router.get(
    '/vacunas-mascotas',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaMascotaController.listarAplicaciones
);

router.get(
    '/vacunas-mascotas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaMascotaController.buscarAplicacion
);

router.put(
    '/vacunas-mascotas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaMascotaController.actualizarAplicacion
);

router.delete(
    '/vacunas-mascotas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaMascotaController.eliminarAplicacion
);

// Clientes: consultar las aplicaciones de sus propias mascotas

router.get(
    '/mis-vacunas-aplicadas',
    verificarToken,
    verificarRol('CLIENTE'),
    vacunaMascotaController.listarAplicacionesDeCliente
);

router.get(
    '/mis-vacunas-aplicadas/:id',
    verificarToken,
    verificarRol('CLIENTE'),
    vacunaMascotaController.buscarAplicacionDeCliente
);

module.exports = router;
