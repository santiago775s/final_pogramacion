import { InventarioTienda } from '../../services/InventarioTienda';
import { Producto } from '../../domain/entities/Producto';

export class BuscarProducto {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(id: string): Producto | undefined {
    return this._inventario.obtenerProducto(id);
  }

  ejecutarPorTermino(termino: string): Producto[] {
    return this._inventario.buscarPorNombre(termino);
  }
}
