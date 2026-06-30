import { Request, Response, NextFunction } from 'express';
import { StockInsuficienteException } from '../../exceptions/StockInsuficienteException';
import { ProductoInvalidoException } from '../../exceptions/ProductoInvalidoException';
import { MovimientoInvalidoException } from '../../exceptions/MovimientoInvalidoException';

export function errorMiddleware(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[ERROR]', err);

  if (err instanceof StockInsuficienteException) {
    res.status(400).json({ error: err.message });
    return;
  }
  if (err instanceof ProductoInvalidoException) {
    res.status(400).json({ error: err.message });
    return;
  }
  if (err instanceof MovimientoInvalidoException) {
    res.status(400).json({ error: err.message });
    return;
  }

  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(status).json({
    error: message,
    timestamp: new Date().toISOString()
  });
}
