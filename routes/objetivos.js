const express = require('express');
const router = express.Router();
const verificarToken = require('../middleware/auth');
const ctrl = require('../controllers/objetivosController');

router.get('/:periodo', verificarToken, ctrl.obtener);
router.put('/:periodo', verificarToken, ctrl.guardar);

module.exports = router;
