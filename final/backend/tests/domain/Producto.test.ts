import { Producto } from '../../src/domain/entities/Producto';
import { MovimientoStock } from '../../src/domain/entities/MovimientoStock';
import { StockInsuficienteException } from '../../src/exceptions/StockInsuficienteException';
import { MovimientoInvalidoException } from '../../src/exceptions/MovimientoInvalidoException';

describe('Producto', () => {
  it('se crea con stock inicial 0 si no se especifica', () => {
    const producto = new Producto('1', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 2500, 0);
    expect(producto.stock).toBe(0);
  });

  it('registra el stock inicial como un movimiento de entrada', () => {
    const producto = new Producto('1', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 2500, 10);
    expect(producto.stock).toBe(10);
    expect(producto.obtenerMovimientos()).toHaveLength(1);
    expect(producto.obtenerMovimientos()[0].tipo).toBe('ENTRADA');
  });

  it('aplica getters correctamente', () => {
    const producto = new Producto('1', 'Microondas', 'LG', 'COCINA', 450, 5, 2, 'Microondas digital');
    expect(producto.id).toBe('1');
    expect(producto.nombre).toBe('Microondas');
    expect(producto.marca).toBe('LG');
    expect(producto.categoria).toBe('COCINA');
    expect(producto.precio).toBe(450);
    expect(producto.stockMinimo).toBe(2);
    expect(producto.descripcion).toBe('Microondas digital');
    expect(producto.activo).toBe(true);
  });

  it('permite modificar atributos mediante setters', () => {
    const producto = new Producto('1', 'Microondas', 'LG', 'COCINA', 450, 5);
    producto.nombre = 'Microondas Pro';
    producto.marca = 'LG Electronics';
    producto.categoria = 'PEQUENOS_ELECTRODOMESTICOS';
    producto.precio = 499.999;
    producto.stockMinimo = 3;
    producto.descripcion = 'Nueva descripción';

    expect(producto.nombre).toBe('Microondas Pro');
    expect(producto.marca).toBe('LG Electronics');
    expect(producto.categoria).toBe('PEQUENOS_ELECTRODOMESTICOS');
    expect(producto.precio).toBe(500);
    expect(producto.stockMinimo).toBe(3);
    expect(producto.descripcion).toBe('Nueva descripción');
  });

  it('incrementa el stock con un movimiento de ENTRADA', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 5);
    producto.registrarMovimiento(new MovimientoStock('m1', 'ENTRADA', 10, 'Reposición'));
    expect(producto.stock).toBe(15);
  });

  it('decrementa el stock con un movimiento de SALIDA', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 10);
    producto.registrarMovimiento(new MovimientoStock('m1', 'SALIDA', 4, 'Venta'));
    expect(producto.stock).toBe(6);
  });

  it('lanza StockInsuficienteException si la salida supera el stock disponible', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 3);
    expect(() =>
      producto.registrarMovimiento(new MovimientoStock('m1', 'SALIDA', 5, 'Venta'))
    ).toThrow(StockInsuficienteException);
  });

  it('lanza MovimientoInvalidoException si la cantidad es 0 o negativa', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 3);
    expect(() =>
      producto.registrarMovimiento(new MovimientoStock('m1', 'ENTRADA', 0, 'Reposición'))
    ).toThrow(MovimientoInvalidoException);
  });

  it('un movimiento de AJUSTE fija el stock al valor indicado', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 10);
    producto.registrarMovimiento(new MovimientoStock('m1', 'AJUSTE', 3, 'Conteo físico'));
    expect(producto.stock).toBe(3);
  });

  it('elimina un movimiento y recalcula el stock', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 10);
    producto.registrarMovimiento(new MovimientoStock('m2', 'ENTRADA', 5, 'Reposición'));
    expect(producto.stock).toBe(15);
    const eliminado = producto.eliminarMovimiento('m2');
    expect(eliminado).toBe(true);
    expect(producto.stock).toBe(10);
  });

  it('retorna false al intentar eliminar un movimiento inexistente', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 10);
    expect(producto.eliminarMovimiento('no-existe')).toBe(false);
  });

  it('filtra movimientos por tipo', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 10);
    producto.registrarMovimiento(new MovimientoStock('m2', 'SALIDA', 2, 'Venta'));
    const salidas = producto.obtenerMovimientosPorTipo('SALIDA');
    expect(salidas).toHaveLength(1);
  });

  it('detecta correctamente bajo stock', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 120, 3, 5);
    expect(producto.bajoStock()).toBe(true);
  });

  it('calcula el valor de inventario correctamente', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 100, 4);
    expect(producto.valorInventario()).toBe(400);
  });

  it('activa y desactiva un producto', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 100, 4);
    producto.desactivar();
    expect(producto.activo).toBe(false);
    producto.activar();
    expect(producto.activo).toBe(true);
  });

  it('limpia el producto y sus movimientos', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 100, 4);
    producto.limpiar();
    expect(producto.obtenerMovimientos()).toHaveLength(0);
    expect(producto.stock).toBe(0);
    expect(producto.nombre).toBe('');
  });

  it('serializa correctamente a JSON', () => {
    const producto = new Producto('1', 'Licuadora', 'Oster', 'PEQUENOS_ELECTRODOMESTICOS', 100, 4, 2);
    const json = producto.toJSON();
    expect(json.id).toBe('1');
    expect(json.stock).toBe(4);
    expect(json.valorInventario).toBe(400);
    expect(json.bajoStock).toBe(false);
  });
});
