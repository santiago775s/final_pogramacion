import { ExportarProductos } from '../../src/applications/productos/ExportarProductos';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';
import { ProductoInvalidoException } from '../../src/exceptions/ProductoInvalidoException';

describe('ExportarProductos', () => {
  function crearInventarioConDatos() {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5));
    return inventario;
  }

  it('exporta en formato json', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new ExportarProductos(inventario);
    const resultado = casoUso.ejecutar('json');
    expect(JSON.parse(resultado)).toHaveLength(1);
  });

  it('exporta en formato csv', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new ExportarProductos(inventario);
    const resultado = casoUso.ejecutar('csv');
    expect(resultado).toContain('Lavadora');
  });

  it('lanza error si el formato no es soportado', () => {
    const inventario = crearInventarioConDatos();
    const casoUso = new ExportarProductos(inventario);
    expect(() => casoUso.ejecutar('xml' as any)).toThrow(ProductoInvalidoException);
  });
});
