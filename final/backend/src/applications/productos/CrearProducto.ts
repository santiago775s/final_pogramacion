import { InventarioTienda } from '../../services/InventarioTienda';
import { Producto } from '../../domain/entities/Producto';
import { CategoriaProducto } from '../../shared/types/tienda.types';
import { ProductoInvalidoException } from '../../exceptions/ProductoInvalidoException';
import { esTextoValido, esNumeroPositivo } from '../../shared/utils';
import { CATEGORIAS_VALIDAS } from '../../shared/enums';
import { v4 as uuidv4 } from 'uuid';

export interface DatosCrearProducto {
  nombre: string;
  marca: string;
  categoria: CategoriaProducto;
  precio: number;
  stockInicial?: number;
  stockMinimo?: number;
  descripcion?: string;
}

export class CrearProducto {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(datos: DatosCrearProducto): Producto {
    if (!esTextoValido(datos.nombre)) {
      throw new ProductoInvalidoException('El nombre del producto es obligatorio');
    }
    if (!esTextoValido(datos.marca)) {
      throw new ProductoInvalidoException('La marca del producto es obligatoria');
    }
    if (!CATEGORIAS_VALIDAS.includes(datos.categoria as any)) {
      throw new ProductoInvalidoException(`Categoría inválida: ${datos.categoria}`);
    }
    if (!esNumeroPositivo(datos.precio) || datos.precio <= 0) {
      throw new ProductoInvalidoException('El precio debe ser un número mayor a 0');
    }
    if (datos.stockInicial !== undefined && !esNumeroPositivo(datos.stockInicial)) {
      throw new ProductoInvalidoException('El stock inicial debe ser un número mayor o igual a 0');
    }

    const id = uuidv4();
    const producto = new Producto(
      id,
      datos.nombre,
      datos.marca,
      datos.categoria,
      datos.precio,
      datos.stockInicial ?? 0,
      datos.stockMinimo ?? 5,
      datos.descripcion ?? ''
    );
    this._inventario.agregarProducto(producto);
    return producto;
  }
}
