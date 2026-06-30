import { BuscarProducto } from '../../src/applications/productos/BuscarProducto';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';

describe('BuscarProducto', () => {
  function crearInventarioConDatos() {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora Inverter', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    inventario.agregarProducto(new Producto('2', 'Refrigerador', 'Samsung', 'LINEA_BLANCA', 2500, 3));
    return inventario;
  }

  it('encuentra un producto por id', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new BuscarProducto(inventario);
    const producto = casoUso.ejecutar('1');
    expect(producto?.nombre).toBe('Lavadora Inverter');
  });

  it('retorna undefined si el id no existe', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new BuscarProducto(inventario);
    expect(casoUso.ejecutar('no-existe')).toBeUndefined();
  });

  it('busca productos por término (nombre o marca)', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new BuscarProducto(inventario);
    expect(casoUso.ejecutarPorTermino('samsung')).toHaveLength(1);
    expect(casoUso.ejecutarPorTermino('lavadora')).toHaveLength(1);
    expect(casoUso.ejecutarPorTermino('inexistente')).toHaveLength(0);
  });
});
