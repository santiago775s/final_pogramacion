import { IExportador } from '../../domain/ports/IExportador';
import { Producto } from '../../domain/entities/Producto';

export class ExportadorJSON implements IExportador<Producto> {
  exportar(items: Producto[]): string {
    return JSON.stringify(items.map(p => p.toJSON()), null, 2);
  }
}
