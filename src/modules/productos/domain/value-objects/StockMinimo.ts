import { ProductoInvalidoException } from '../../../../shared/exceptions';

export class StockMinimo {
  private readonly _valor: number;

  constructor(valor: number) {
    if (typeof valor !== 'number' || isNaN(valor) || valor < 0) {
      throw new ProductoInvalidoException('El stock mínimo debe ser un número mayor o igual a 0');
    }
    this._valor = Math.floor(valor);
  }

  get valor(): number {
    return this._valor;
  }

  equals(otro: StockMinimo): boolean {
    return this._valor === otro._valor;
  }
}
