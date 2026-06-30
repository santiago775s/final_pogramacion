import { Request, Response, NextFunction } from 'express';
import { InventarioSingleton } from '../../services/InventarioSingleton';
import { CrearProducto } from '../../applications/productos/CrearProducto';
import { ListarProductos } from '../../applications/productos/ListarProductos';
import { BuscarProducto } from '../../applications/productos/BuscarProducto';
import { ActualizarProducto } from '../../applications/productos/ActualizarProducto';
import { EliminarProducto } from '../../applications/productos/EliminarProducto';

export class ProductosController {
  static listar(_req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const casoUso = new ListarProductos(inventario);
    const productos = casoUso.ejecutar().map(p => p.toJSON());
    res.status(200).json({ data: productos });
  }

  static obtener(req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const casoUso = new BuscarProducto(inventario);
    const producto = casoUso.ejecutar(req.params.id);
    if (!producto) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }
    res.status(200).json({ data: producto.toJSON() });
  }

  static buscar(req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const casoUso = new BuscarProducto(inventario);
    const termino = (req.query.q as string) || '';
    const productos = casoUso.ejecutarPorTermino(termino).map(p => p.toJSON());
    res.status(200).json({ data: productos });
  }

  static filtrarPorCategoria(req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const productos = inventario.filtrarPorCategoria(req.params.categoria).map(p => p.toJSON());
    res.status(200).json({ data: productos });
  }

  static crear(req: Request, res: Response, next: NextFunction): void {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const casoUso = new CrearProducto(inventario);
      const producto = casoUso.ejecutar(req.body);
      res.status(201).json({ data: producto.toJSON() });
    } catch (err) {
      next(err);
    }
  }

  static actualizar(req: Request, res: Response, next: NextFunction): void {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const casoUso = new ActualizarProducto(inventario);
      const producto = casoUso.ejecutar(req.params.id, req.body);
      res.status(200).json({ data: producto.toJSON() });
    } catch (err) {
      next(err);
    }
  }

  static eliminar(req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const casoUso = new EliminarProducto(inventario);
    const eliminado = casoUso.ejecutar(req.params.id);
    if (!eliminado) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }
    res.status(200).json({ data: { eliminado: true } });
  }
}
