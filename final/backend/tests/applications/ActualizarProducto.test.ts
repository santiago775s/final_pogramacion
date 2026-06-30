import { ActualizarProducto } from '../../src/applications/productos/ActualizarProducto';
import { InventarioTienda } from '../../src/services/InventarioTienda';
import { ValidadorMovimiento } from '../../src/services/ValidadorMovimiento';
import { Producto } from '../../src/domain/entities/Producto';
import { ProductoInvalidoException } from '../../src/exceptions/ProductoInvalidoException';

describe('ActualizarProducto', () => {
  function crearInventarioConProducto() {
    const inventario = new InventarioTienda(new ValidadorMovimiento());
    inventario.agregarProducto(new Producto('1', 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', 1800, 5, 5));
    return inventario;
  }

  it('actualiza los campos especificados', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new ActualizarProducto(inventario);
    const producto = casoUso.ejecutar('1', { nombre: 'Lavadora Pro', precio: 1999.99 });
    expect(producto.nombre).toBe('Lavadora Pro');
    expect(producto.precio).toBe(1999.99);
  });

  it('lanza error si el producto no existe', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new ActualizarProducto(inventario);
    expect(() => casoUso.ejecutar('no-existe', { nombre: 'X' })).toThrow(ProductoInvalidoException);
  });

  it('rechaza precio inválido', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new ActualizarProducto(inventario);
    expect(() => casoUso.ejecutar('1', { precio: -10 })).toThrow(ProductoInvalidoException);
  });

  it('rechaza stockMinimo inválido', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new ActualizarProducto(inventario);
    expect(() => casoUso.ejecutar('1', { stockMinimo: -1 })).toThrow(ProductoInvalidoException);
  });

  it('actualiza categoría y descripción', () => {
    const inventario = crearInventarioConProducto();
    const casoUso = new ActualizarProducto(inventario);
    const producto = casoUso.ejecutar('1', { categoria: 'COCINA', descripcion: 'Nueva' });
    expect(producto.categoria).toBe('COCINA');
    expect(producto.descripcion).toBe('Nueva');
  });
});
