import { Producto } from '../entities/Producto';
import { CategoriaProducto } from '../../../../shared/types';

export interface IProductoRepositorio {
  guardar(producto: Producto): Promise<void>;
  buscarPorId(id: string): Promise<Producto | null>;
  buscarTodos(): Promise<Producto[]>;
  buscarPorCategoria(categoria: CategoriaProducto): Promise<Producto[]>;
  buscarPorTermino(termino: string): Promise<Producto[]>;
  buscarBajoStock(): Promise<Producto[]>;
  eliminar(id: string): Promise<boolean>;
  existe(id: string): Promise<boolean>;
}
