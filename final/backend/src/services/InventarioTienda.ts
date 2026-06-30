import { Producto } from '../domain/entities/Producto';
import { MovimientoStock } from '../domain/entities/MovimientoStock';
import { IValidadorMovimiento } from '../domain/interfaces/IValidadorMovimiento';
import { IExportador } from '../domain/interfaces/IExportador';
import { PilaHistorial } from '../generics/PilaHistorial';
import { Cambio, ResumenInventarioDTO } from '../shared/types/tienda.types';
import { redondearMoneda } from '../shared/utils';

export class InventarioTienda {
  private _productos: Map<string, Producto>;
  private _historial: PilaHistorial<Cambio>;
  private _validadorMovimiento: IValidadorMovimiento;

  constructor(validadorMovimiento: IValidadorMovimiento, limiteHistorial: number = 100) {
    this._productos = new Map();
    this._historial = new PilaHistorial<Cambio>(limiteHistorial);
    this._validadorMovimiento = validadorMovimiento;
  }

  agregarProducto(producto: Producto): void {
    this._productos.set(producto.id, producto);
    this._historial.push({
      tipo: 'agregar_producto',
      entidadId: producto.id,
      timestamp: new Date()
    });
  }

  obtenerProducto(id: string): Producto | undefined {
    return this._productos.get(id);
  }

  obtenerProductos(): readonly Producto[] {
    return Array.from(this._productos.values());
  }

  eliminarProducto(id: string): boolean {
    const producto = this._productos.get(id);
    if (!producto) return false;
    producto.limpiar();
    this._productos.delete(id);
    this._historial.push({
      tipo: 'eliminar_producto',
      entidadId: id,
      timestamp: new Date()
    });
    return true;
  }

  registrarMovimiento(productoId: string, movimiento: MovimientoStock): Producto {
    const producto = this._productos.get(productoId);
    if (!producto) {
      throw new Error('Producto no encontrado');
    }
    this._validadorMovimiento.validar(producto, movimiento);
    producto.registrarMovimiento(movimiento);
    this._historial.push({
      tipo: 'movimiento_stock',
      entidadId: productoId,
      timestamp: new Date()
    });
    return producto;
  }

  buscarPorNombre(termino: string): Producto[] {
    const lower = termino.toLowerCase();
    return this.obtenerProductos().filter(
      p => p.nombre.toLowerCase().includes(lower) || p.marca.toLowerCase().includes(lower)
    );
  }

  filtrarPorCategoria(categoria: string): Producto[] {
    return this.obtenerProductos().filter(p => p.categoria === categoria);
  }

  obtenerProductosBajoStock(): Producto[] {
    return this.obtenerProductos().filter(p => p.bajoStock());
  }

  obtenerHistorial(): readonly Cambio[] {
    return this._historial.obtenerTodos();
  }

  exportarProductos(exportador: IExportador<Producto>): string {
    return exportador.exportar(Array.from(this._productos.values()));
  }

  obtenerResumen(): ResumenInventarioDTO {
    const productos = this.obtenerProductos();
    const totalUnidades = productos.reduce((acc, p) => acc + p.stock, 0);
    const valorTotalInventario = redondearMoneda(
      productos.reduce((acc, p) => acc + p.valorInventario(), 0)
    );
    const productosBajoStock = productos.filter(p => p.bajoStock()).length;

    return {
      totalProductos: productos.length,
      totalUnidades,
      valorTotalInventario,
      productosBajoStock
    };
  }

  obtenerResumenMemoria(): { totalProductos: number; totalMovimientos: number; referenciasActivas: number } {
    let totalMovimientos = 0;
    let referenciasActivas = 0;
    for (const producto of this._productos.values()) {
      referenciasActivas++;
      totalMovimientos += producto.obtenerMovimientos().length;
      referenciasActivas += producto.obtenerMovimientos().length;
    }
    return {
      totalProductos: this._productos.size,
      totalMovimientos,
      referenciasActivas
    };
  }
}
