import { Worker } from 'worker_threads';
import path from 'path';

describe('Worker de inventario', () => {
  const workerPath = path.resolve(__dirname, '../../src/workers/worker.ts');

  test('debe validar consistencia con inventario válido', (done) => {
    const worker = new Worker(workerPath, {
      workerData: {
        productos: [
          {
            id: '1',
            nombre: 'Lavadora',
            stock: 10,
            precio: 1800,
            movimientos: [{ tipo: 'ENTRADA', cantidad: 10 }]
          }
        ],
        operacion: 'validar_consistencia'
      }
    });

    worker.on('message', (resultado) => {
      expect(resultado.exito).toBe(true);
      expect(resultado.resultado.valido).toBe(true);
      expect(resultado.resultado.errores).toEqual([]);
      worker.terminate();
      done();
    });

    worker.on('error', (err) => {
      worker.terminate();
      done(err);
    });
  }, 10000);

  test('debe detectar inconsistencia entre stock y movimientos', (done) => {
    const worker = new Worker(workerPath, {
      workerData: {
        productos: [
          {
            id: '1',
            nombre: 'Lavadora',
            stock: 99,
            precio: 1800,
            movimientos: [{ tipo: 'ENTRADA', cantidad: 10 }]
          }
        ],
        operacion: 'validar_consistencia'
      }
    });

    worker.on('message', (resultado) => {
      expect(resultado.exito).toBe(true);
      expect(resultado.resultado.valido).toBe(false);
      expect(resultado.resultado.errores[0]).toContain('no coincide');
      worker.terminate();
      done();
    });

    worker.on('error', (err) => {
      worker.terminate();
      done(err);
    });
  }, 10000);

  test('debe calcular resumen por categoría', (done) => {
    const worker = new Worker(workerPath, {
      workerData: {
        productos: [
          { id: '1', categoria: 'COCINA', stock: 5, valorInventario: 500, movimientos: [] },
          { id: '2', categoria: 'COCINA', stock: 3, valorInventario: 300, movimientos: [] }
        ],
        operacion: 'resumen_categorias'
      }
    });

    worker.on('message', (resultado) => {
      expect(resultado.exito).toBe(true);
      expect(resultado.resultado[0].categoria).toBe('COCINA');
      expect(resultado.resultado[0].totalProductos).toBe(2);
      expect(resultado.resultado[0].totalUnidades).toBe(8);
      worker.terminate();
      done();
    });

    worker.on('error', (err) => {
      worker.terminate();
      done(err);
    });
  }, 10000);

  test('debe retornar error con operación desconocida', (done) => {
    const worker = new Worker(workerPath, {
      workerData: {
        productos: [],
        operacion: 'operacion_inexistente'
      }
    });

    worker.on('message', (resultado) => {
      expect(resultado.exito).toBe(false);
      expect(resultado.error).toContain('Operación desconocida');
      worker.terminate();
      done();
    });

    worker.on('error', (err) => {
      worker.terminate();
      done(err);
    });
  }, 10000);
});
