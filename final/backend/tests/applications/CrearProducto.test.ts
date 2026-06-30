import { CrearProducto } from '../../src/applications/productos/CrearProducto';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { ProductoInvalidoException } from '../../src/exceptions/ProductoInvalidoException';

describe('CrearProducto', () => {
  function crearCasoUso() {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    return { casoUso: new CrearProducto(inventario), inventario };
  }

  it('crea un producto válido y lo agrega al inventario', () => {
    const { casoUso, inventario } = crearCasoUso();
    const producto = casoUso.ejecutar({
      nombre: 'Refrigerador',
      marca: 'Samsung',
      categoria: 'LINEA_BLANCA',
      precio: 2500,
      stockInicial: 10
    });
    expect(producto.nombre).toBe('Refrigerador');
    expect(inventario.obtenerProductos()).toHaveLength(1);
  });

  it('rechaza nombre vacío', () => {
    const { casoUso } = crearCasoUso();
    expect(() =>
      casoUso.ejecutar({ nombre: '', marca: 'Samsung', categoria: 'LINEA_BLANCA', precio: 100 })
    ).toThrow(ProductoInvalidoException);
  });

  it('rechaza marca vacía', () => {
    const { casoUso } = crearCasoUso();
    expect(() =>
      casoUso.ejecutar({ nombre: 'Refri', marca: '', categoria: 'LINEA_BLANCA', precio: 100 })
    ).toThrow(ProductoInvalidoException);
  });

  it('rechaza categoría inválida', () => {
    const { casoUso } = crearCasoUso();
    expect(() =>
      casoUso.ejecutar({ nombre: 'Refri', marca: 'Samsung', categoria: 'NO_EXISTE' as any, precio: 100 })
    ).toThrow(ProductoInvalidoException);
  });

  it('rechaza precio menor o igual a 0', () => {
    const { casoUso } = crearCasoUso();
    expect(() =>
      casoUso.ejecutar({ nombre: 'Refri', marca: 'Samsung', categoria: 'LINEA_BLANCA', precio: 0 })
    ).toThrow(ProductoInvalidoException);
  });

  it('rechaza stock inicial negativo', () => {
    const { casoUso } = crearCasoUso();
    expect(() =>
      casoUso.ejecutar({
        nombre: 'Refri',
        marca: 'Samsung',
        categoria: 'LINEA_BLANCA',
        precio: 100,
        stockInicial: -1
      })
    ).toThrow(ProductoInvalidoException);
  });

  it('usa valores por defecto cuando no se especifican', () => {
    const { casoUso } = crearCasoUso();
    const producto = casoUso.ejecutar({
      nombre: 'Refri',
      marca: 'Samsung',
      categoria: 'LINEA_BLANCA',
      precio: 100
    });
    expect(producto.stock).toBe(0);
    expect(producto.stockMinimo).toBe(5);
  });
});
