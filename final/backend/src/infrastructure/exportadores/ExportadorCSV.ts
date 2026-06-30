import { Producto } from '../../domain/entities/Producto';
import { IExportador } from '../../domain/interfaces/IExportador';

export class ExportadorCSV implements IExportador<Producto> {
  exportar(items: Producto[]): string {
    const encabezado = 'id,nombre,marca,categoria,precio,stock,stockMinimo,activo,valorInventario';
    const filas = items.map(p => {
      const dto = p.toJSON();
      return [
        dto.id,
        dto.nombre,
        dto.marca,
        dto.categoria,
        dto.precio,
        dto.stock,
        dto.stockMinimo,
        dto.activo,
        dto.valorInventario
      ].join(',');
    });
    return [encabezado, ...filas].join('\n');
  }
}
