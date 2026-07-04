import { ProductoInvalidoException } from '../../../../shared/exceptions';

export class Precio {
  private readonly _valor: number;

  constructor(valor: number) {
    if (typeof valor !== 'number' || isNaN(valor) || valor <= 0) {
      throw new ProductoInvalidoException('El precio debe ser un número mayor a 0');
    }
    this._valor = Math.round(valor * 100) / 100;
  }

  get valor(): number {
    return this._valor;
  }

  equals(otro: Precio): boolean {
    return this._valor === otro._valor;
  }

  toString(): string {
    return `Bs ${this._valor.toFixed(2)}`;
  }
}
