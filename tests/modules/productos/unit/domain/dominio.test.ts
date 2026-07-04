import { Producto } from '../../../../../src/modules/productos/domain/entities/Producto';
import { MovimientoStock } from '../../../../../src/modules/productos/domain/entities/MovimientoStock';
import { Precio } from '../../../../../src/modules/productos/domain/value-objects/Precio';
import { StockMinimo } from '../../../../../src/modules/productos/domain/value-objects/StockMinimo';
import { StockInsuficienteException, MovimientoInvalidoException, ProductoInvalidoException } from '../../../../../src/shared/exceptions';

function crearProducto(overrides: Partial<{ stock: number; stockMin: number }> = {}) {
  return new Producto(
    '1',
    'Refrigerador',
    'Samsung',
    'LINEA_BLANCA',
    new Precio(2500),
    overrides.stock ?? 10,
    new StockMinimo(overrides.stockMin ?? 5)
  );
}

describe('Producto - Entidad de Dominio', () => {
  it('se crea correctamente con stock inicial', () => {
    const p = crearProducto({ stock: 10 });
    expect(p.stock).toBe(10);
    expect(p.nombre).toBe('Refrigerador');
    expect(p.activo).toBe(true);
    expect(p.obtenerMovimientos()).toHaveLength(1);
  });

  it('se crea con stock 0 si stockInicial es 0', () => {
    const p = crearProducto({ stock: 0 });
    expect(p.stock).toBe(0);
    expect(p.obtenerMovimientos()).toHaveLength(0);
  });

  it('ENTRADA incrementa el stock', () => {
    const p = crearProducto({ stock: 5 });
    p.registrarMovimiento(new MovimientoStock('m1', 'ENTRADA', 3, 'Reposición'));
    expect(p.stock).toBe(8);
  });

  it('SALIDA decrementa el stock', () => {
    const p = crearProducto({ stock: 10 });
    p.registrarMovimiento(new MovimientoStock('m1', 'SALIDA', 4, 'Venta'));
    expect(p.stock).toBe(6);
  });

  it('AJUSTE fija el stock al valor indicado', () => {
    const p = crearProducto({ stock: 10 });
    p.registrarMovimiento(new MovimientoStock('m1', 'AJUSTE', 3, 'Conteo físico'));
    expect(p.stock).toBe(3);
  });

  it('lanza StockInsuficienteException si SALIDA supera stock', () => {
    const p = crearProducto({ stock: 3 });
    expect(() => p.registrarMovimiento(new MovimientoStock('m1', 'SALIDA', 5, 'Venta')))
      .toThrow(StockInsuficienteException);
  });

  it('lanza MovimientoInvalidoException si cantidad es 0', () => {
    const p = crearProducto();
    expect(() => p.registrarMovimiento(new MovimientoStock('m1', 'ENTRADA', 0, 'Test')))
      .toThrow(MovimientoInvalidoException);
  });

  it('elimina un movimiento y recalcula el stock', () => {
    const p = crearProducto({ stock: 10 });
    p.registrarMovimiento(new MovimientoStock('m2', 'ENTRADA', 5, 'Extra'));
    expect(p.stock).toBe(15);
    p.eliminarMovimiento('m2');
    expect(p.stock).toBe(10);
  });

  it('detecta bajo stock correctamente', () => {
    const p = crearProducto({ stock: 2, stockMin: 5 });
    expect(p.bajoStock()).toBe(true);
  });

  it('calcula el valor de inventario', () => {
    const p = crearProducto({ stock: 4 });
    expect(p.valorInventario()).toBe(10000);
  });

  it('activa y desactiva el producto', () => {
    const p = crearProducto();
    p.desactivar();
    expect(p.activo).toBe(false);
    p.activar();
    expect(p.activo).toBe(true);
  });

  it('serializa a JSON correctamente', () => {
    const p = crearProducto({ stock: 10 });
    const json = p.toJSON();
    expect(json.id).toBe('1');
    expect(json.precio).toBe(2500);
    expect(json.stock).toBe(10);
    expect(json.bajoStock).toBe(false);
    expect(json.valorInventario).toBe(25000);
  });

  it('limpiar vacía los movimientos y resetea el stock', () => {
    const p = crearProducto({ stock: 10 });
    p.limpiar();
    expect(p.obtenerMovimientos()).toHaveLength(0);
    expect(p.stock).toBe(0);
  });
});

describe('MovimientoStock - Entidad', () => {
  it('se crea con los datos correctos', () => {
    const fecha = new Date('2026-01-01');
    const m = new MovimientoStock('m1', 'ENTRADA', 10, 'Compra', fecha);
    expect(m.tipo).toBe('ENTRADA');
    expect(m.cantidad).toBe(10);
    expect(m.fecha).toBe(fecha);
  });

  it('serializa a JSON', () => {
    const fecha = new Date('2026-01-01T00:00:00.000Z');
    const m = new MovimientoStock('m1', 'AJUSTE', 7, 'Conteo', fecha);
    expect(m.toJSON()).toEqual({ id: 'm1', tipo: 'AJUSTE', cantidad: 7, motivo: 'Conteo', fecha: fecha.toISOString() });
  });

  it('limpiar resetea cantidad y motivo', () => {
    const m = new MovimientoStock('m1', 'SALIDA', 5, 'Venta');
    m.limpiar();
    expect(m.cantidad).toBe(0);
    expect(m.motivo).toBe('');
  });
});

describe('Value Object - Precio', () => {
  it('acepta un precio positivo', () => {
    expect(new Precio(1500).valor).toBe(1500);
  });

  it('redondea a 2 decimales', () => {
    expect(new Precio(10.005).valor).toBe(10.01);
  });

  it('lanza excepción si precio es 0 o negativo', () => {
    expect(() => new Precio(0)).toThrow(ProductoInvalidoException);
    expect(() => new Precio(-100)).toThrow(ProductoInvalidoException);
  });

  it('equals compara dos precios', () => {
    expect(new Precio(100).equals(new Precio(100))).toBe(true);
    expect(new Precio(100).equals(new Precio(200))).toBe(false);
  });
});

describe('Value Object - StockMinimo', () => {
  it('acepta valor 0 o positivo', () => {
    expect(new StockMinimo(0).valor).toBe(0);
    expect(new StockMinimo(5).valor).toBe(5);
  });

  it('lanza excepción si es negativo', () => {
    expect(() => new StockMinimo(-1)).toThrow(ProductoInvalidoException);
  });
});
