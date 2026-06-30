import { RegistrarMovimientoStock } from '../../src/applications/productos/RegistrarMovimientoStock';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';
import { MovimientoInvalidoException } from '../../src/exceptions/MovimientoInvalidoException';
import { StockInsuficienteException } from '../../src/exceptions/StockInsuficienteException';

describe('RegistrarMovimientoStock', () => {
  function crearInventarioConProducto() {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    return inventario;
  }

  it('registra una entrada de stock correctamente', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    const producto = casoUso.ejecutar('1', { tipo: 'ENTRADA', cantidad: 5, motivo: 'Reposición' });
    expect(producto.stock).toBe(10);
  });

  it('registra una salida de stock correctamente', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    const producto = casoUso.ejecutar('1', { tipo: 'SALIDA', cantidad: 2, motivo: 'Venta' });
    expect(producto.stock).toBe(3);
  });

  it('rechaza tipo de movimiento inválido', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    expect(() =>
      casoUso.ejecutar('1', { tipo: 'INVALIDO' as any, cantidad: 2, motivo: 'Venta' })
    ).toThrow(MovimientoInvalidoException);
  });

  it('rechaza cantidad inválida', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    expect(() =>
      casoUso.ejecutar('1', { tipo: 'ENTRADA', cantidad: 0, motivo: 'Reposición' })
    ).toThrow(MovimientoInvalidoException);
  });

  it('rechaza motivo vacío', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    expect(() =>
      casoUso.ejecutar('1', { tipo: 'ENTRADA', cantidad: 2, motivo: '' })
    ).toThrow(MovimientoInvalidoException);
  });

  it('propaga StockInsuficienteException si la salida excede el stock', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new RegistrarMovimientoStock(inventario);
    expect(() =>
      casoUso.ejecutar('1', { tipo: 'SALIDA', cantidad: 100, motivo: 'Venta' })
    ).toThrow(StockInsuficienteException);
  });
});
