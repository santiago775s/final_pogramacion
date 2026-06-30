import { EliminarProducto } from '../../src/applications/productos/EliminarProducto';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';

describe('EliminarProducto', () => {
  it('elimina un producto existente', () => {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    const casoUso = new EliminarProducto(inventario);
    expect(casoUso.ejecutar('1')).toBe(true);
    expect(inventario.obtenerProducto('1')).toBeUndefined();
  });

  it('retorna false si el producto no existe', () => {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    const casoUso = new EliminarProducto(inventario);
    expect(casoUso.ejecutar('no-existe')).toBe(false);
  });
});
