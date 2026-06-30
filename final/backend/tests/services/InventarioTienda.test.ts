import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';
import { MovimientoStock } from '../../src/domain/entities/MovimientoStock';
import { ExportadorJSON } from '../../src/infrastructure/exportadores/ExportadorJSON';
import { ExportadorCSV } from '../../src/infrastructure/exportadores/ExportadorCSV';

function crearInventario(): InventarioTienda {
  return new InventarioTienda(new ValidadorMovimiento());
}

describe('InventarioTienda', () => {
  it('agrega y obtiene un producto', () => {
    const inventario = crearInventario();
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    inventario.agregarProducto(producto);
    expect(inventario.obtenerProducto('1')).toBe(producto);
    expect(inventario.obtenerProductos()).toHaveLength(1);
  });

  it('elimina un producto existente', () => {
    const inventario = crearInventario();
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    inventario.agregarProducto(producto);
    expect(inventario.eliminarProducto('1')).toBe(true);
    expect(inventario.obtenerProducto('1')).toBeUndefined();
  });

  it('retorna false al eliminar un producto que no existe', () => {
    const inventario = crearInventario();
    expect(inventario.eliminarProducto('no-existe')).toBe(false);
  });

  it('registra un movimiento de stock sobre un producto existente', () => {
    const inventario = crearInventario();
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    inventario.agregarProducto(producto);
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 5, 'Reposición');
    inventario.registrarMovimiento('1', movimiento);
    expect(producto.stock).toBe(10);
  });

  it('lanza error si el producto no existe al registrar movimiento', () => {
    const inventario = crearInventario();
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 5, 'Reposición');
    expect(() => inventario.registrarMovimiento('no-existe', movimiento)).toThrow('Producto no encontrado');
  });

  it('busca productos por nombre o marca', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora Inverter', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    inventario.agregarProducto(new Producto('2', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 2500, 3));
    expect(inventario.buscarPorNombre('lavadora')).toHaveLength(1);
    expect(inventario.buscarPorNombre('samsung')).toHaveLength(1);
  });

  it('filtra productos por categoría', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    inventario.agregarProducto(new Producto('2', 'Microondas', 'LG', 'COCINA', 450, 3));
    expect(inventario.filtrarPorCategoria('COCINA')).toHaveLength(1);
  });

  it('obtiene productos con bajo stock', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 1, 5));
    inventario.agregarProducto(new Producto('2', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 2500, 20, 5));
    expect(inventario.obtenerProductosBajoStock()).toHaveLength(1);
  });

  it('registra historial de cambios', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    expect(inventario.obtenerHistorial().length).toBeGreaterThan(0);
  });

  it('exporta productos en formato JSON', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    const resultado = inventario.exportarProductos(new ExportadorJSON());
    expect(JSON.parse(resultado)).toHaveLength(1);
  });

  it('exporta productos en formato CSV', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    const resultado = inventario.exportarProductos(new ExportadorCSV());
    expect(resultado.split('\n')).toHaveLength(2);
  });

  it('calcula el resumen general del inventario', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 100, 2, 5));
    inventario.agregarProducto(new Producto('2', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 200, 3, 1));
    const resumen = inventario.obtenerResumen();
    expect(resumen.totalProductos).toBe(2);
    expect(resumen.totalUnidades).toBe(5);
    expect(resumen.valorTotalInventario).toBe(800);
    expect(resumen.productosBajoStock).toBe(1);
  });

  it('calcula el resumen de memoria', () => {
    const inventario = crearInventario();
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 100, 2, 5));
    const resumen = inventario.obtenerResumenMemoria();
    expect(resumen.totalProductos).toBe(1);
    expect(resumen.totalMovimientos).toBe(1);
  });
});
