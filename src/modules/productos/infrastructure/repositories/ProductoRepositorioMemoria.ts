import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { Producto } from '../../domain/entities/Producto';
import { CategoriaProducto } from '../../../../shared/types';

export class ProductoRepositorioMemoria implements IProductoRepositorio {
  private _almacen: Map<string, Producto> = new Map();

  async guardar(producto: Producto): Promise<void> {
    this._almacen.set(producto.id, producto);
  }

  async buscarPorId(id: string): Promise<Producto | null> {
    return this._almacen.get(id) ?? null;
  }

  async buscarTodos(): Promise<Producto[]> {
    return Array.from(this._almacen.values());
  }

  async buscarPorCategoria(categoria: CategoriaProducto): Promise<Producto[]> {
    return Array.from(this._almacen.values()).filter(p => p.categoria === categoria);
  }

  async buscarPorTermino(termino: string): Promise<Producto[]> {
    const lower = termino.toLowerCase();
    return Array.from(this._almacen.values()).filter(
      p =>
        p.nombre.toLowerCase().includes(lower) ||
        p.marca.toLowerCase().includes(lower)
    );
  }

  async buscarBajoStock(): Promise<Producto[]> {
    return Array.from(this._almacen.values()).filter(p => p.bajoStock());
  }

  async eliminar(id: string): Promise<boolean> {
    const producto = this._almacen.get(id);
    if (!producto) return false;
    producto.limpiar();
    return this._almacen.delete(id);
  }

  async existe(id: string): Promise<boolean> {
    return this._almacen.has(id);
  }

  // Sólo para tests: limpiar el estado interno
  limpiarParaTests(): void {
    this._almacen.clear();
  }
}
