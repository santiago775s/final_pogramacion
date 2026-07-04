import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { IExportador } from '../../domain/ports/IExportador';
import { Producto } from '../../domain/entities/Producto';
import { ProductoInvalidoException } from '../../../../shared/exceptions';

export class ExportarProductos {
  constructor(
    private readonly _repositorio: IProductoRepositorio,
    private readonly _exportadorJSON: IExportador<Producto>,
    private readonly _exportadorCSV: IExportador<Producto>
  ) {}

  async ejecutar(formato: 'json' | 'csv'): Promise<string> {
    const productos = await this._repositorio.buscarTodos();
    if (formato === 'json') return this._exportadorJSON.exportar(productos);
    if (formato === 'csv') return this._exportadorCSV.exportar(productos);
    throw new ProductoInvalidoException(`Formato de exportación no soportado: ${formato}`);
  }
}
