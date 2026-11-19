
const express = require('express');
const router = express.Router();

const citaController = require('../controllers/CitasController');

const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Rutas del administrador

router.get(
    '/citas',
    verificarToken,
    verificarRol('ADMIN'),
    citaController.listarCitas
);

router.get(
    '/citas/:id',
    verificarToken,
    verificarRol('ADMIN'),
    citaController.buscarCita
);

router.put(
    '/citas/:id',
    verificarToken,
    verificarRol('ADMIN'),
    citaController.modificarCita
);

router.patch(
    '/citas/:id/estado',
    verificarToken,
    verificarRol('ADMIN'),
    citaController.cambiarEstadoCita
);

// Rutas del cliente

router.post(
    '/citas',
    verificarToken,
    verificarRol('CLIENTE'),
    citaController.registrarCita
);

router.get(
    '/mis-citas',
    verificarToken,
    verificarRol('CLIENTE'),
    citaController.listarMisCitas
);

router.patch(
    '/mis-citas/:id/cancelar',
    verificarToken,
    verificarRol('CLIENTE'),
    citaController.cancelarMiCita
);

// Ruta del veterinario

router.get(
    '/citas-veterinario',
    verificarToken,
    verificarRol('VETERINARIO'),
    citaController.listarCitasVeterinario
);

module.exports = router;
