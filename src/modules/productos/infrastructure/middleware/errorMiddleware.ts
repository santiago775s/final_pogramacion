import { Request, Response, NextFunction } from 'express';
import {
  StockInsuficienteException,
  ProductoInvalidoException,
  MovimientoInvalidoException,
  ProductoNoEncontradoException,
} from '../../../../shared/exceptions';

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction): void {
  console.error('[ERROR]', err.message);

  if (err instanceof ProductoNoEncontradoException) {
    res.status(404).json({ error: err.message }); return;
  }
  if (
    err instanceof StockInsuficienteException ||
    err instanceof ProductoInvalidoException ||
    err instanceof MovimientoInvalidoException
  ) {
    res.status(400).json({ error: err.message }); return;
  }

  res.status(500).json({ error: err.message || 'Error interno del servidor' });
}
