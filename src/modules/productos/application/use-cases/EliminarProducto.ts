import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { ProductoNoEncontradoException } from '../../../../shared/exceptions';

export class EliminarProducto {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutar(id: string): Promise<void> {
    const existe = await this._repositorio.existe(id);
    if (!existe) throw new ProductoNoEncontradoException(id);
    await this._repositorio.eliminar(id);
  }
}
