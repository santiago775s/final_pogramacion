export class MovimientoInvalidoException extends Error {
  constructor(mensaje: string) {
    super(`[MOVIMIENTO] ${mensaje}`);
    this.name = 'MovimientoInvalidoException';
    (Error as any).captureStackTrace(this, MovimientoInvalidoException);
  }
}
