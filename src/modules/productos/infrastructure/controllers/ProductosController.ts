import { Request, Response, NextFunction } from 'express';
import { Producto } from '../../domain/entities/Producto';
import * as container from '../container';

export class ProductosController {
  static async listar(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productos = await container.listarProductos.ejecutar();
      res.status(200).json({ data: productos.map((p: Producto) => p.toJSON()) });
    } catch (err) { next(err); }
  }

  static async obtener(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const producto = await container.buscarProducto.ejecutarPorId(req.params.id);
      res.status(200).json({ data: producto.toJSON() });
    } catch (err) { next(err); }
  }

  static async buscar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productos = await container.buscarProducto.ejecutarPorTermino((req.query.q as string) || '');
      res.status(200).json({ data: productos.map((p: Producto) => p.toJSON()) });
    } catch (err) { next(err); }
  }

  static async filtrarCategoria(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productos = await container.productoRepositorio.buscarPorCategoria(req.params.categoria as any);
      res.status(200).json({ data: productos.map((p: Producto) => p.toJSON()) });
    } catch (err) { next(err); }
  }

  static async crear(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const producto = await container.crearProducto.ejecutar(req.body);
      res.status(201).json({ data: producto.toJSON() });
    } catch (err) { next(err); }
  }

  static async actualizar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const producto = await container.actualizarProducto.ejecutar(req.params.id, req.body);
      res.status(200).json({ data: producto.toJSON() });
    } catch (err) { next(err); }
  }

  static async eliminar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      await container.eliminarProducto.ejecutar(req.params.id);
      res.status(200).json({ data: { eliminado: true } });
    } catch (err) { next(err); }
  }

  static async registrarMovimiento(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const producto = await container.registrarMovimientoStock.ejecutar(req.params.id, req.body);
      res.status(200).json({ data: producto.toJSON() });
    } catch (err) { next(err); }
  }

  static async resumen(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = await container.obtenerResumen.ejecutar();
      res.status(200).json({ data });
    } catch (err) { next(err); }
  }

  static async bajoStock(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const productos = await container.productoRepositorio.buscarBajoStock();
      res.status(200).json({ data: productos.map((p: Producto) => p.toJSON()) });
    } catch (err) { next(err); }
  }

  static async exportar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const formato = (req.query.formato as 'json' | 'csv') || 'json';
      const contenido = await container.exportarProductos.ejecutar(formato);
      res.status(200).json({ data: contenido, formato });
    } catch (err) { next(err); }
  }
}
