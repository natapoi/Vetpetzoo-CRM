
const express = require('express');
const router = express.Router();

const historialController =
    require('../controllers/HistorialClinicoController');

const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Rutas del administrador

router.get(
    '/historial-clinico',
    verificarToken,
    verificarRol('ADMIN'),
    historialController.listarHistoriales
);

router.get(
    '/historial-clinico/:id',
    verificarToken,
    verificarRol('ADMIN'),
    historialController.buscarHistorial
);

// Rutas del veterinario

router.post(
    '/historial-clinico',
    verificarToken,
    verificarRol('VETERINARIO'),
    historialController.registrarHistorial
);

router.put(
    '/historial-clinico/:id',
    verificarToken,
    verificarRol('VETERINARIO'),
    historialController.modificarHistorial
);

// Rutas del cliente

router.get(
    '/mi-historial-clinico',
    verificarToken,
    verificarRol('CLIENTE'),
    historialController.listarMisHistoriales
);

module.exports = router;
