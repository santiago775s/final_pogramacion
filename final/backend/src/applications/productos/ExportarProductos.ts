import { InventarioTienda } from '../../services/InventarioTienda';
import { ExportadorJSON } from '../../infrastructure/exportadores/ExportadorJSON';
import { ExportadorCSV } from '../../infrastructure/exportadores/ExportadorCSV';
import { ProductoInvalidoException } from '../../exceptions/ProductoInvalidoException';

export class ExportarProductos {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(formato: 'json' | 'csv'): string {
    if (formato === 'json') {
      return this._inventario.exportarProductos(new ExportadorJSON());
    }
    if (formato === 'csv') {
      return this._inventario.exportarProductos(new ExportadorCSV());
    }
    throw new ProductoInvalidoException(`Formato de exportación no soportado: ${formato}`);
  }
}
