export class StockInsuficienteException extends Error {
  constructor(mensaje: string) {
    super(`[STOCK] ${mensaje}`);
    this.name = 'StockInsuficienteException';
    (Error as any).captureStackTrace(this, StockInsuficienteException);
  }
}
