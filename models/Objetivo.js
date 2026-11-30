const mongoose = require('mongoose');

// Objetivo de productos a vender en un mes. "periodo" es el mes con formato AAAA-MM (ej: "2026-11").
const objetivoSchema = new mongoose.Schema({
  periodo: { type: String, required: true, unique: true, match: /^\d{4}-(0[1-9]|1[0-2])$/ },
  unidades: { type: Number, required: true, min: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Objetivo', objetivoSchema);
