import { parentPort, workerData } from 'worker_threads';

interface WorkerData {
  productos: any[];
  operacion: string;
}

const { productos, operacion } = workerData as WorkerData;

if (operacion === 'validar_consistencia') {
  const errores: string[] = [];

  for (const p of productos) {
    const totalCalculado = (p.movimientos || []).reduce((acc: number, m: any) => {
      if (m.tipo === 'ENTRADA') return acc + m.cantidad;
      if (m.tipo === 'SALIDA') return acc - m.cantidad;
      if (m.tipo === 'AJUSTE') return m.cantidad;
      return acc;
    }, 0);

    if (totalCalculado !== p.stock) {
      errores.push(
        `Producto ${p.id} (${p.nombre}): stock registrado ${p.stock} no coincide con el calculado ${totalCalculado}`
      );
    }

    if (p.stock < 0) {
      errores.push(`Producto ${p.id} (${p.nombre}): stock negativo (${p.stock})`);
    }

    if (p.precio <= 0) {
      errores.push(`Producto ${p.id} (${p.nombre}): precio inválido (${p.precio})`);
    }
  }

  parentPort?.postMessage({
    exito: true,
    resultado: { valido: errores.length === 0, errores }
  });
} else if (operacion === 'resumen_categorias') {
  const resumenPorCategoria = new Map<string, { totalProductos: number; totalUnidades: number; valorTotal: number }>();

  for (const p of productos) {
    const actual = resumenPorCategoria.get(p.categoria) || { totalProductos: 0, totalUnidades: 0, valorTotal: 0 };
    actual.totalProductos += 1;
    actual.totalUnidades += p.stock;
    actual.valorTotal += p.valorInventario;
    resumenPorCategoria.set(p.categoria, actual);
  }

  const resultado = Array.from(resumenPorCategoria.entries()).map(([categoria, datos]) => ({
    categoria,
    ...datos
  }));

  parentPort?.postMessage({ exito: true, resultado });
} else {
  parentPort?.postMessage({ exito: false, error: `Operación desconocida: ${operacion}` });
}
