import { Request, Response, NextFunction } from 'express';
import { InventarioSingleton } from '../../services/InventarioSingleton';
import { RegistrarMovimientoStock } from '../../applications/productos/RegistrarMovimientoStock';
import { ExportarProductos } from '../../applications/productos/ExportarProductos';
import { ProcesadorInventario } from '../../services/ProcesadorInventario';

export class InventarioController {
  static registrarMovimiento(req: Request, res: Response, next: NextFunction): void {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const casoUso = new RegistrarMovimientoStock(inventario);
      const producto = casoUso.ejecutar(req.params.id, req.body);
      res.status(200).json({ data: producto.toJSON() });
    } catch (err) {
      next(err);
    }
  }

  static resumen(_req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    res.status(200).json({ data: inventario.obtenerResumen() });
  }

  static bajoStock(_req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    const productos = inventario.obtenerProductosBajoStock().map(p => p.toJSON());
    res.status(200).json({ data: productos });
  }

  static exportar(req: Request, res: Response, next: NextFunction): void {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const casoUso = new ExportarProductos(inventario);
      const formato = (req.query.formato as 'json' | 'csv') || 'json';
      const contenido = casoUso.ejecutar(formato);
      res.status(200).json({ data: contenido, formato });
    } catch (err) {
      next(err);
    }
  }

  static historial(_req: Request, res: Response): void {
    const inventario = InventarioSingleton.obtenerInstancia();
    res.status(200).json({ data: inventario.obtenerHistorial() });
  }

  static async validar(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const productos = [...inventario.obtenerProductos()];
      const resultado = await ProcesadorInventario.ejecutar(productos, 'validar_consistencia');
      res.status(200).json({ data: resultado });
    } catch (err) {
      next(err);
    }
  }

  static async resumenPorCategoria(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const inventario = InventarioSingleton.obtenerInstancia();
      const productos = [...inventario.obtenerProductos()];
      const resultado = await ProcesadorInventario.ejecutar(productos, 'resumen_categorias');
      res.status(200).json({ data: resultado });
    } catch (err) {
      next(err);
    }
  }
}
