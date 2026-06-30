import { ListarProductos } from '../../src/applications/productos/ListarProductos';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';

describe('ListarProductos', () => {
  it('retorna lista vacía si no hay productos', () => {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    const casoUso = new ListarProductos(inventario);
    expect(casoUso.ejecutar()).toEqual([]);
  });

  it('retorna todos los productos registrados', () => {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    inventario.agregarProducto(new Producto('2', 'Microondas', 'LG', 'COCINA', 450, 3));
    const casoUso = new ListarProductos(inventario);
    expect(casoUso.ejecutar()).toHaveLength(2);
  });
});
