import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';
import { MovimientoStock } from '../../src/domain/entities/MovimientoStock';
import { MovimientoInvalidoException } from '../../src/exceptions/MovimientoInvalidoException';

describe('ValidadorMovimiento', () => {
  const validador = new ValidadorMovimiento();

  it('rechaza una entrada de stock para un producto inactivo', () => {
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    producto.desactivar();
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 3, 'Reposición');
    expect(() => validador.validar(producto, movimiento)).toThrow(MovimientoInvalidoException);
  });

  it('rechaza cantidad menor o igual a 0', () => {
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 0, 'Reposición');
    expect(() => validador.validar(producto, movimiento)).toThrow(MovimientoInvalidoException);
  });

  it('rechaza movimientos sin motivo', () => {
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 3, '   ');
    expect(() => validador.validar(producto, movimiento)).toThrow(MovimientoInvalidoException);
  });

  it('acepta un movimiento válido', () => {
    const producto = new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5);
    const movimiento = new MovimientoStock('m1', 'SALIDA', 2, 'Venta');
    expect(() => validador.validar(producto, movimiento)).not.toThrow();
  });
});
