import { Producto } from '../../domain/entities/Producto';
import { IExportador } from '../../domain/interfaces/IExportador';

export class ExportadorJSON implements IExportador<Producto> {
  exportar(items: Producto[]): string {
    return JSON.stringify(items.map(p => p.toJSON()), null, 2);
  }
}
