export class StockInsuficienteException extends Error {
  constructor(mensaje: string) {
    super(`[STOCK] ${mensaje}`);
    this.name = 'StockInsuficienteException';
  }
}

export class ProductoInvalidoException extends Error {
  constructor(mensaje: string) {
    super(`[PRODUCTO] ${mensaje}`);
    this.name = 'ProductoInvalidoException';
  }
}

export class MovimientoInvalidoException extends Error {
  constructor(mensaje: string) {
    super(`[MOVIMIENTO] ${mensaje}`);
    this.name = 'MovimientoInvalidoException';
  }
}

export class ProductoNoEncontradoException extends Error {
  constructor(id: string) {
    super(`[PRODUCTO] No encontrado: ${id}`);
    this.name = 'ProductoNoEncontradoException';
  }
}
