import { InventarioTienda } from '../../services/InventarioTienda';
import { Producto } from '../../domain/entities/Producto';
import { CategoriaProducto } from '../../shared/types/tienda.types';
import { ProductoInvalidoException } from '../../exceptions/ProductoInvalidoException';
import { esNumeroPositivo } from '../../shared/utils';

export interface DatosActualizarProducto {
  nombre?: string;
  marca?: string;
  categoria?: CategoriaProducto;
  precio?: number;
  stockMinimo?: number;
  descripcion?: string;
}

export class ActualizarProducto {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(id: string, datos: DatosActualizarProducto): Producto {
    const producto = this._inventario.obtenerProducto(id);
    if (!producto) {
      throw new ProductoInvalidoException('Producto no encontrado');
    }
    if (datos.nombre !== undefined) producto.nombre = datos.nombre;
    if (datos.marca !== undefined) producto.marca = datos.marca;
    if (datos.categoria !== undefined) producto.categoria = datos.categoria;
    if (datos.descripcion !== undefined) producto.descripcion = datos.descripcion;
    if (datos.precio !== undefined) {
      if (!esNumeroPositivo(datos.precio) || datos.precio <= 0) {
        throw new ProductoInvalidoException('El precio debe ser un número mayor a 0');
      }
      producto.precio = datos.precio;
    }
    if (datos.stockMinimo !== undefined) {
      if (!esNumeroPositivo(datos.stockMinimo)) {
        throw new ProductoInvalidoException('El stock mínimo debe ser un número mayor o igual a 0');
      }
      producto.stockMinimo = datos.stockMinimo;
    }
    return producto;
  }
}
