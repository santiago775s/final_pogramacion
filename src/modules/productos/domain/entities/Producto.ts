import { MovimientoStock } from './MovimientoStock';
import { Precio } from '../value-objects/Precio';
import { StockMinimo } from '../value-objects/StockMinimo';
import { CategoriaProducto, ProductoDTO, TipoMovimiento } from '../../../../shared/types';
import { StockInsuficienteException } from '../../../../shared/exceptions';
import { MovimientoInvalidoException } from '../../../../shared/exceptions';

export class Producto {
  private _id: string;
  private _nombre: string;
  private _marca: string;
  private _categoria: CategoriaProducto;
  private _precio: Precio;
  private _stock: number;
  private _stockMinimo: StockMinimo;
  private _descripcion: string;
  private _activo: boolean;
  private _movimientos: MovimientoStock[];

  constructor(
    id: string,
    nombre: string,
    marca: string,
    categoria: CategoriaProducto,
    precio: Precio,
    stockInicial: number,
    stockMinimo: StockMinimo,
    descripcion: string = ''
  ) {
    this._id = id;
    this._nombre = nombre;
    this._marca = marca;
    this._categoria = categoria;
    this._precio = precio;
    this._stock = 0;
    this._stockMinimo = stockMinimo;
    this._descripcion = descripcion;
    this._activo = true;
    this._movimientos = [];

    if (stockInicial > 0) {
      this.registrarMovimiento(
        new MovimientoStock(`init-${id}`, 'ENTRADA', stockInicial, 'Stock inicial')
      );
    }
  }

  get id(): string { return this._id; }
  get nombre(): string { return this._nombre; }
  get marca(): string { return this._marca; }
  get categoria(): CategoriaProducto { return this._categoria; }
  get precio(): Precio { return this._precio; }
  get stock(): number { return this._stock; }
  get stockMinimo(): StockMinimo { return this._stockMinimo; }
  get descripcion(): string { return this._descripcion; }
  get activo(): boolean { return this._activo; }

  set nombre(valor: string) { this._nombre = valor; }
  set marca(valor: string) { this._marca = valor; }
  set categoria(valor: CategoriaProducto) { this._categoria = valor; }
  set precio(valor: Precio) { this._precio = valor; }
  set stockMinimo(valor: StockMinimo) { this._stockMinimo = valor; }
  set descripcion(valor: string) { this._descripcion = valor; }

  registrarMovimiento(movimiento: MovimientoStock): void {
    if (movimiento.cantidad <= 0) {
      throw new MovimientoInvalidoException('La cantidad del movimiento debe ser mayor a 0');
    }
    if (movimiento.tipo === 'SALIDA' && movimiento.cantidad > this._stock) {
      throw new StockInsuficienteException(
        `Stock insuficiente en "${this._nombre}". Disponible: ${this._stock}, solicitado: ${movimiento.cantidad}`
      );
    }

    if (movimiento.tipo === 'ENTRADA') this._stock += movimiento.cantidad;
    else if (movimiento.tipo === 'SALIDA') this._stock -= movimiento.cantidad;
    else if (movimiento.tipo === 'AJUSTE') this._stock = movimiento.cantidad;

    this._movimientos.push(movimiento);
    this._movimientos.sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
  }

  eliminarMovimiento(movimientoId: string): boolean {
    const index = this._movimientos.findIndex(m => m.id === movimientoId);
    if (index === -1) return false;
    this._movimientos[index].limpiar();
    this._movimientos.splice(index, 1);
    this._recalcularStock();
    return true;
  }

  private _recalcularStock(): void {
    let total = 0;
    for (const m of this._movimientos) {
      if (m.tipo === 'ENTRADA') total += m.cantidad;
      else if (m.tipo === 'SALIDA') total -= m.cantidad;
      else if (m.tipo === 'AJUSTE') total = m.cantidad;
    }
    this._stock = total;
  }

  obtenerMovimientos(): readonly MovimientoStock[] {
    return [...this._movimientos];
  }

  obtenerMovimientosPorTipo(tipo: TipoMovimiento): MovimientoStock[] {
    return this._movimientos.filter(m => m.tipo === tipo);
  }

  bajoStock(): boolean {
    return this._stock <= this._stockMinimo.valor;
  }

  valorInventario(): number {
    return Math.round(this._precio.valor * this._stock * 100) / 100;
  }

  activar(): void { this._activo = true; }
  desactivar(): void { this._activo = false; }

  limpiar(): void {
    this._movimientos.forEach(m => m.limpiar());
    this._movimientos = [];
    this._nombre = '';
    this._descripcion = '';
    this._stock = 0;
  }

  toJSON(): ProductoDTO {
    return {
      id: this._id,
      nombre: this._nombre,
      marca: this._marca,
      categoria: this._categoria,
      precio: this._precio.valor,
      stock: this._stock,
      stockMinimo: this._stockMinimo.valor,
      descripcion: this._descripcion,
      activo: this._activo,
      movimientos: this._movimientos.map(m => m.toJSON()),
      valorInventario: this.valorInventario(),
      bajoStock: this.bajoStock(),
    };
  }
}
