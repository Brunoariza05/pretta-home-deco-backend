const Objetivo = require('../models/Objetivo');

const FORMATO_PERIODO = /^\d{4}-(0[1-9]|1[0-2])$/;

// GET /api/objetivos/:periodo  → el objetivo de ese mes, o null si todavía no se fijó
exports.obtener = async (req, res) => {
  try {
    const { periodo } = req.params;
    if (!FORMATO_PERIODO.test(periodo)) return res.status(400).json({ error: 'Período inválido (usar AAAA-MM)' });
    const objetivo = await Objetivo.findOne({ periodo });
    res.json(objetivo || null);
  } catch (err) {
    console.error('Error al obtener objetivo:', err.message);
    res.status(500).json({ error: 'Error al obtener el objetivo' });
  }
};

// PUT /api/objetivos/:periodo  → crea o modifica el objetivo de ese mes
exports.guardar = async (req, res) => {
  try {
    const { periodo } = req.params;
    if (!FORMATO_PERIODO.test(periodo)) return res.status(400).json({ error: 'Período inválido (usar AAAA-MM)' });

    const unidades = Number(req.body.unidades);
    if (!Number.isInteger(unidades) || unidades < 1 || unidades > 1000000) {
      return res.status(400).json({ error: 'El objetivo debe ser un número entero de 1 en adelante' });
    }

    const objetivo = await Objetivo.findOneAndUpdate(
      { periodo },
      { unidades },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.json(objetivo);
  } catch (err) {
    console.error('Error al guardar objetivo:', err.message);
    res.status(500).json({ error: 'Error al guardar el objetivo' });
  }
};
