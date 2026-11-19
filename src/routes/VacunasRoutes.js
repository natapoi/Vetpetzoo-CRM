
const express = require('express');
const router = express.Router();

const vacunaController = require('../controllers/VacunasController');
const verificarToken = require('../middlewares/authMiddleware');
const verificarRol = require('../middlewares/roleMiddleware');

// Rutas para administradores y veterinarios

router.post(
    '/vacunas',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaController.crearVacuna
);

router.get(
    '/vacunas',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaController.listarVacunas
);

router.get(
    '/vacunas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaController.buscarVacuna
);

router.put(
    '/vacunas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaController.actualizarVacuna
);

router.delete(
    '/vacunas/:id',
    verificarToken,
    verificarRol('ADMIN', 'VETERINARIO'),
    vacunaController.eliminarVacuna
);

// Rutas para clientes

router.get(
    '/mis-vacunas',
    verificarToken,
    verificarRol('CLIENTE'),
    vacunaController.listarVacunasDeCliente
);

router.get(
    '/mis-vacunas/:id',
    verificarToken,
    verificarRol('CLIENTE'),
    vacunaController.buscarVacunaDeCliente
);

module.exports = router;
