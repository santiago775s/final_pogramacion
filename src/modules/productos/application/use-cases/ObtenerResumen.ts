import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { ResumenInventarioDTO } from '../../../../shared/types';

export class ObtenerResumen {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutar(): Promise<ResumenInventarioDTO> {
    const productos = await this._repositorio.buscarTodos();
    const totalUnidades = productos.reduce((acc, p) => acc + p.stock, 0);
    const valorTotalInventario = Math.round(
      productos.reduce((acc, p) => acc + p.valorInventario(), 0) * 100
    ) / 100;
    const productosBajoStock = productos.filter(p => p.bajoStock()).length;

    return {
      totalProductos: productos.length,
      totalUnidades,
      valorTotalInventario,
      productosBajoStock,
    };
  }
}
