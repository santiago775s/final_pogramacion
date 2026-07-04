import { TipoMovimiento, MovimientoStockDTO } from '../../../../shared/types';

export class MovimientoStock {
  private _id: string;
  private _tipo: TipoMovimiento;
  private _cantidad: number;
  private _motivo: string;
  private _fecha: Date;

  constructor(
    id: string,
    tipo: TipoMovimiento,
    cantidad: number,
    motivo: string,
    fecha: Date = new Date()
  ) {
    this._id = id;
    this._tipo = tipo;
    this._cantidad = cantidad;
    this._motivo = motivo;
    this._fecha = fecha;
  }

  get id(): string { return this._id; }
  get tipo(): TipoMovimiento { return this._tipo; }
  get cantidad(): number { return this._cantidad; }
  get motivo(): string { return this._motivo; }
  get fecha(): Date { return this._fecha; }

  limpiar(): void {
    this._cantidad = 0;
    this._motivo = '';
  }

  toJSON(): MovimientoStockDTO {
    return {
      id: this._id,
      tipo: this._tipo,
      cantidad: this._cantidad,
      motivo: this._motivo,
      fecha: this._fecha.toISOString(),
    };
  }
}
