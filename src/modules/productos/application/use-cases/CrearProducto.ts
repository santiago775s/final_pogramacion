import { v4 as uuidv4 } from 'uuid';
import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { Producto } from '../../domain/entities/Producto';
import { Precio } from '../../domain/value-objects/Precio';
import { StockMinimo } from '../../domain/value-objects/StockMinimo';
import { CategoriaProducto, CATEGORIAS_VALIDAS } from '../../../../shared/types';
import { ProductoInvalidoException } from '../../../../shared/exceptions';
import { esTextoValido, esNumeroPositivo } from '../../../../shared/utils';

export interface CrearProductoDTO {
  nombre: string;
  marca: string;
  categoria: CategoriaProducto;
  precio: number;
  stockInicial?: number;
  stockMinimo?: number;
  descripcion?: string;
}

export class CrearProducto {
  constructor(private readonly _repositorio: IProductoRepositorio) {}

  async ejecutar(datos: CrearProductoDTO): Promise<Producto> {
    if (!esTextoValido(datos.nombre)) {
      throw new ProductoInvalidoException('El nombre del producto es obligatorio');
    }
    if (!esTextoValido(datos.marca)) {
      throw new ProductoInvalidoException('La marca del producto es obligatoria');
    }
    if (!CATEGORIAS_VALIDAS.includes(datos.categoria)) {
      throw new ProductoInvalidoException(`Categoría inválida: ${datos.categoria}`);
    }
    if (datos.stockInicial !== undefined && !esNumeroPositivo(datos.stockInicial)) {
      throw new ProductoInvalidoException('El stock inicial debe ser un número mayor o igual a 0');
    }

    const producto = new Producto(
      uuidv4(),
      datos.nombre.trim(),
      datos.marca.trim(),
      datos.categoria,
      new Precio(datos.precio),
      datos.stockInicial ?? 0,
      new StockMinimo(datos.stockMinimo ?? 5),
      datos.descripcion?.trim() ?? ''
    );

    await this._repositorio.guardar(producto);
    return producto;
  }
}
