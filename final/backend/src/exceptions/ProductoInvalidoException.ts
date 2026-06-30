export class ProductoInvalidoException extends Error {
  constructor(mensaje: string) {
    super(`[PRODUCTO] ${mensaje}`);
    this.name = 'ProductoInvalidoException';
    (Error as any).captureStackTrace(this, ProductoInvalidoException);
  }
}
