// Carga 1000 ventas de EJEMPLO (desde 2022 hasta el 31/12/2027) para ver los reportes con datos reales.
//
//   node seeds/seed-ventas.js            -> SIMULACIÓN: muestra qué generaría, no escribe nada
//   node seeds/seed-ventas.js --aplicar  -> inserta las 1000 ventas en la base
//   node seeds/seed-ventas.js --borrar   -> borra SOLO las ventas de ejemplo (las reales no se tocan)
//
// Las ventas de ejemplo usan tus productos reales, respetan su fechaDeAlta y tienen más movimiento
// en fechas especiales (Día del Padre, del Amigo, del Niño, de la Madre y Navidad). No modifican el stock.

const path = require('path');

// ---------- Generador (lógica pura: no usa la base, por eso se puede probar sola) ----------
function mulberry32(semilla) {
  let a = semilla >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const diaDelAnio = (anio, mes0, dia) => new Date(anio, mes0, dia, 12, 0, 0);
function nEsimoDomingo(anio, mes0, n) {
  const d = new Date(anio, mes0, 1, 12);
  const primerDomingo = 1 + ((7 - d.getDay()) % 7);
  return new Date(anio, mes0, primerDomingo + 7 * (n - 1), 12);
}
function fechasEspeciales(anio) {
  return [
    nEsimoDomingo(anio, 5, 3),   // Día del Padre (3er domingo de junio)
    diaDelAnio(anio, 6, 20),     // Día del Amigo
    nEsimoDomingo(anio, 7, 3),   // Día del Niño (3er domingo de agosto)
    nEsimoDomingo(anio, 9, 3),   // Día de la Madre (3er domingo de octubre)
    diaDelAnio(anio, 11, 25),    // Navidad
  ];
}

function elegirPonderado(pesos, azar) {
  const total = pesos.reduce((a, b) => a + b, 0);
  let r = azar() * total;
  for (let i = 0; i < pesos.length; i++) { r -= pesos[i]; if (r < 0) return i; }
  return pesos.length - 1;
}

function generarVentas({ productos, cantidad = 1000, desde, hasta, semilla = 2026 }) {
  const azar = mulberry32(semilla);
  const inicio = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate());
  const fin = new Date(hasta.getFullYear(), hasta.getMonth(), hasta.getDate());

  // Solo productos cuya fechaDeAlta sea anterior o igual al límite "hasta"
  const productosDisponibles = productos.filter(
    (p) => !p.fechaDeAlta || new Date(p.fechaDeAlta) <= hasta
  );
  if (productosDisponibles.length === 0) {
    throw new Error('Ningún producto tiene una fechaDeAlta anterior a la fecha límite de ventas.');
  }

  // Peso de cada día: más ventas en fin de semana, negocio que va creciendo y picos antes de fechas especiales
  const dias = [];
  const totalDias = Math.round((fin - inicio) / 86400000) + 1;
  for (let i = 0; i < totalDias; i++) {
    const d = new Date(inicio.getFullYear(), inicio.getMonth(), inicio.getDate() + i);
    let peso = 0.75 + 0.5 * (i / Math.max(1, totalDias - 1));
    if ([0, 6].includes(d.getDay())) peso *= 1.3;
    if (d.getDay() === 5) peso *= 1.15;
    for (const f of fechasEspeciales(d.getFullYear())) {
      const faltan = Math.round((f - d) / 86400000);
      if (faltan >= 0 && faltan <= 6) peso *= 1 + 2 * (1 - faltan / 7);
    }
    peso *= 0.8 + 0.4 * azar();
    dias.push({ d, peso });
  }

  // Productos: unos se venden mucho más que otros
  const orden = productosDisponibles
    .map((p, i) => ({ p, k: azar(), i }))
    .sort((a, b) => a.k - b.k)
    .map((x) => x.p);
  const popularidad = orden.map((_, r) => 1 / Math.pow(r + 1, 0.8));
  const horas = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];
  const pesoHoras = [1, 2, 3, 3, 2, 2, 2, 3, 4, 5, 5, 3, 1];

  const ventas = [];
  for (let n = 0; n < cantidad; n++) {
    // 1. Elegimos primero los productos de la venta
    const cuantos = [1, 2, 3, 4][elegirPonderado([55, 30, 12, 3], azar)];
    const elegidos = new Set();
    while (elegidos.size < Math.min(cuantos, orden.length)) elegidos.add(elegirPonderado(popularidad, azar));

    let maxFechaAlta = inicio;
    const items = [...elegidos].map((idx) => {
      const p = orden[idx];
      if (p.fechaDeAlta) {
        const fa = new Date(p.fechaDeAlta);
        if (fa > maxFechaAlta) maxFechaAlta = fa;
      }
      const cantidadItem = [1, 2, 3][elegirPonderado([70, 22, 8], azar)];
      return { producto: p._id, nombre: p.nombre, cantidad: cantidadItem, precioUnitario: p.precio };
    });

    // 2. Filtramos los días válidos a partir de la fechaDeAlta más reciente del carrito
    const diaMinimo = new Date(maxFechaAlta.getFullYear(), maxFechaAlta.getMonth(), maxFechaAlta.getDate());
    const idxMin = Math.min(
      dias.length - 1,
      Math.max(0, Math.round((diaMinimo - inicio) / 86400000))
    );
    const diasValidos = dias.slice(idxMin);

    const { d } = diasValidos[elegirPonderado(diasValidos.map((x) => x.peso), azar)];
    const hora = horas[elegirPonderado(pesoHoras, azar)];

    // Hora de Argentina (UTC-3) guardada como fecha real
    let fecha = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), hora + 3, Math.floor(azar() * 60), Math.floor(azar() * 60)));

    // Aseguramos que la fecha/hora exacta sea posterior a maxFechaAlta y no supere "hasta"
    if (fecha <= maxFechaAlta) {
      const margenMs = Math.max(1000, hasta.getTime() - maxFechaAlta.getTime());
      fecha = new Date(maxFechaAlta.getTime() + Math.floor(azar() * margenMs) + 1);
    }
    if (fecha > hasta) {
      const piso = Math.max(inicio.getTime(), maxFechaAlta.getTime());
      fecha = new Date(piso + Math.floor(azar() * Math.max(0, hasta.getTime() - piso)));
    }

    const total = items.reduce((acc, it) => acc + it.cantidad * it.precioUnitario, 0);
    ventas.push({ items, total, createdAt: fecha, updatedAt: fecha });
  }
  return ventas.sort((a, b) => a.createdAt - b.createdAt);
}

// ---------- Ejecución contra la base ----------
async function main() {
  require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
  const mongoose = require('mongoose');
  const Producto = require('../models/Producto');
  const Venta = require('../models/Venta');
  const Contador = require('../models/Contador');
  const aplicar = process.argv.includes('--aplicar');
  const borrar = process.argv.includes('--borrar');

  await mongoose.connect(process.env.MONGO_URI);

  if (borrar) {
    const r = await Venta.collection.deleteMany({ demo: true });
    console.log(`🗑️  Se borraron ${r.deletedCount} ventas de ejemplo.`);
    return mongoose.disconnect();
  }

  const productos = await Producto.find({}, 'nombre precio fechaDeAlta').lean();
  if (productos.length === 0) throw new Error('No hay productos cargados: cargá productos antes de generar ventas.');

  const ventas = generarVentas({
    productos,
    cantidad: 1000,
    desde: new Date(2022, 0, 1),
    hasta: new Date(2027, 11, 31, 23, 59, 59, 999),
  });
  const unidades = ventas.reduce((a, v) => a + v.items.reduce((s, i) => s + i.cantidad, 0), 0);
  const facturado = ventas.reduce((a, v) => a + v.total, 0);
  console.log(`Se generarían ${ventas.length} ventas con ${productos.length} productos, del ${ventas[0].createdAt.toLocaleDateString('es-AR')} al ${ventas.at(-1).createdAt.toLocaleDateString('es-AR')}.`);
  console.log(`Unidades vendidas: ${unidades} · Facturación total: $${facturado.toLocaleString('es-AR')}`);

  if (!aplicar) {
    console.log('\nEsto fue una simulación. Para guardarlas: node seeds/seed-ventas.js --aplicar');
    return mongoose.disconnect();
  }

  // Los números de venta (V-0001...) continúan desde el último que exista
  const contador = await Contador.findOne({ _id: 'ventas' });
  let numero = contador ? contador.valor : 0;
  const docs = ventas.map((v) => ({ ...v, numero: ++numero, demo: true, __v: 0 }));
  await Venta.collection.insertMany(docs);
  await Contador.findOneAndUpdate({ _id: 'ventas' }, { valor: numero }, { upsert: true });
  console.log(`✅ ${docs.length} ventas de ejemplo guardadas (V-${String(docs[0].numero).padStart(4, '0')} a V-${String(numero).padStart(4, '0')}).`);
  console.log('Para borrarlas cuando termines la demo: node seeds/seed-ventas.js --borrar');
  await mongoose.disconnect();
}

module.exports = { generarVentas };
if (require.main === module) main().catch((e) => { console.error('❌', e.message); process.exit(1); });