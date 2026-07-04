import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { Producto } from '../../domain/entities/Producto';
import { ProductoNoEncontradoException } from '../../../../shared/exceptions';

export class BuscarProducto {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutarPorId(id: string): Promise<Producto> {
    const producto = await this._repositorio.buscarPorId(id);
    if (!producto) throw new ProductoNoEncontradoException(id);
    return producto;
  }

  async ejecutarPorTermino(termino: string): Promise<Producto[]> {
    return this._repositorio.buscarPorTermino(termino);
  }
}
