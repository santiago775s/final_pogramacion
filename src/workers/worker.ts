import { parentPort, workerData } from 'worker_threads';

interface WorkerData {
  productos: any[];
  operacion: string;
}

const { productos, operacion } = workerData as WorkerData;

if (operacion === 'validar_consistencia') {
  const errores: string[] = [];

  for (const p of productos) {
    let calculado = 0;
    for (const m of p.movimientos || []) {
      if (m.tipo === 'ENTRADA') calculado += m.cantidad;
      else if (m.tipo === 'SALIDA') calculado -= m.cantidad;
      else if (m.tipo === 'AJUSTE') calculado = m.cantidad;
    }
    if (calculado !== p.stock) {
      errores.push(`Producto "${p.nombre}": stock registrado ${p.stock} ≠ calculado ${calculado}`);
    }
    if (p.precio <= 0) {
      errores.push(`Producto "${p.nombre}": precio inválido (${p.precio})`);
    }
  }

  parentPort?.postMessage({ exito: true, resultado: { valido: errores.length === 0, errores } });
} else if (operacion === 'resumen_categorias') {
  const mapa = new Map<string, { totalProductos: number; totalUnidades: number; valorTotal: number }>();

  for (const p of productos) {
    const actual = mapa.get(p.categoria) ?? { totalProductos: 0, totalUnidades: 0, valorTotal: 0 };
    actual.totalProductos += 1;
    actual.totalUnidades += p.stock;
    actual.valorTotal += p.valorInventario;
    mapa.set(p.categoria, actual);
  }

  parentPort?.postMessage({
    exito: true,
    resultado: Array.from(mapa.entries()).map(([categoria, datos]) => ({ categoria, ...datos })),
  });
} else {
  parentPort?.postMessage({ exito: false, error: `Operación desconocida: ${operacion}` });
}
