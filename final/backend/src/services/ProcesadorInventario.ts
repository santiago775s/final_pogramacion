import { Worker } from 'worker_threads';
import path from 'path';
import { Producto } from '../domain/entities/Producto';

export interface ResultadoWorker<T> {
  exito: boolean;
  resultado?: T;
  error?: string;
}

export class ProcesadorInventario {
  static ejecutar<T>(productos: Producto[], operacion: string): Promise<ResultadoWorker<T>> {
    return new Promise((resolve, reject) => {
      const isTest = process.env.NODE_ENV === 'test';
      const rutaWorker = isTest
        ? path.resolve(__dirname, '../../src/workers/worker.ts')
        : path.resolve(__dirname, '../workers/worker.js');

      const worker = new Worker(rutaWorker, {
        workerData: {
          productos: productos.map(p => p.toJSON()),
          operacion
        },
        execArgv: isTest ? ['-r', 'ts-node/register'] : undefined
      });

      worker.on('message', (mensaje: ResultadoWorker<T>) => {
        resolve(mensaje);
        worker.terminate();
      });

      worker.on('error', (err) => {
        reject(err);
      });

      worker.on('exit', (code) => {
        if (code !== 0) {
          reject(new Error(`Worker finalizó con código ${code}`));
        }
      });
    });
  }
}
