import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { Producto } from '../../domain/entities/Producto';

export class ListarProductos {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutar(): Promise<Producto[]> {
    return this._repositorio.buscarTodos();
  }
}
