import { InventarioTienda } from '../../services/InventarioTienda';
import { Producto } from '../../domain/entities/Producto';

export class ListarProductos {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(): Producto[] {
    return [...this._inventario.obtenerProductos()];
  }
}
