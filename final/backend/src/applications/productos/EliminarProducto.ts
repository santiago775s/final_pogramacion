import { InventarioTienda } from '../../services/InventarioTienda';

export class EliminarProducto {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(id: string): boolean {
    return this._inventario.eliminarProducto(id);
  }
}
