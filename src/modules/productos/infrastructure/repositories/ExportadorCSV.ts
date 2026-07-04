import { IExportador } from '../../domain/ports/IExportador';
import { Producto } from '../../domain/entities/Producto';

export class ExportadorCSV implements IExportador<Producto> {
  exportar(items: Producto[]): string {
    const encabezado = 'id,nombre,marca,categoria,precio,stock,stockMinimo,activo,valorInventario';
    const filas = items.map(p => {
      const d = p.toJSON();
      return [d.id, d.nombre, d.marca, d.categoria, d.precio, d.stock, d.stockMinimo, d.activo, d.valorInventario].join(',');
    });
    return [encabezado, ...filas].join('\n');
  }
}
