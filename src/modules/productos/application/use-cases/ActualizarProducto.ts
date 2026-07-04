import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { Producto } from '../../domain/entities/Producto';
import { Precio } from '../../domain/value-objects/Precio';
import { StockMinimo } from '../../domain/value-objects/StockMinimo';
import { CategoriaProducto } from '../../../../shared/types';
import { ProductoNoEncontradoException } from '../../../../shared/exceptions';

export interface ActualizarProductoDTO {
  nombre?: string;
  marca?: string;
  categoria?: CategoriaProducto;
  precio?: number;
  stockMinimo?: number;
  descripcion?: string;
}

export class ActualizarProducto {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutar(id: string, datos: ActualizarProductoDTO): Promise<Producto> {
    const producto = await this._repositorio.buscarPorId(id);
    if (!producto) throw new ProductoNoEncontradoException(id);

    if (datos.nombre !== undefined) producto.nombre = datos.nombre.trim();
    if (datos.marca !== undefined) producto.marca = datos.marca.trim();
    if (datos.categoria !== undefined) producto.categoria = datos.categoria;
    if (datos.descripcion !== undefined) producto.descripcion = datos.descripcion.trim();
    if (datos.precio !== undefined) producto.precio = new Precio(datos.precio);
    if (datos.stockMinimo !== undefined) producto.stockMinimo = new StockMinimo(datos.stockMinimo);

    await this._repositorio.guardar(producto);
    return producto;
  }
}
