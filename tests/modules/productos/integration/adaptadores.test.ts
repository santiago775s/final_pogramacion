import { ProductoRepositorioMemoria } from '../../../../src/modules/productos/infrastructure/repositories/ProductoRepositorioMemoria';
import { ValidadorMovimiento } from '../../../../src/modules/productos/infrastructure/repositories/ValidadorMovimiento';
import { ExportadorJSON } from '../../../../src/modules/productos/infrastructure/repositories/ExportadorJSON';
import { ExportadorCSV } from '../../../../src/modules/productos/infrastructure/repositories/ExportadorCSV';
import { Producto } from '../../../../src/modules/productos/domain/entities/Producto';
import { MovimientoStock } from '../../../../src/modules/productos/domain/entities/MovimientoStock';
import { Precio } from '../../../../src/modules/productos/domain/value-objects/Precio';
import { StockMinimo } from '../../../../src/modules/productos/domain/value-objects/StockMinimo';
import { MovimientoInvalidoException } from '../../../../src/shared/exceptions';

function productoBase(id = '1', stock = 10, stockMin = 5) {
  return new Producto(id, 'Lavadora', 'Whirlpool', 'LINEA_BLANCA', new Precio(1800), stock, new StockMinimo(stockMin));
}

describe('Adaptador: ProductoRepositorioMemoria', () => {
  let repo: ProductoRepositorioMemoria;

  beforeEach(() => { repo = new ProductoRepositorioMemoria(); });

  it('guarda y recupera un producto por id', async () => {
    const p = productoBase();
    await repo.guardar(p);
    const encontrado = await repo.buscarPorId('1');
    expect(encontrado?.nombre).toBe('Lavadora');
  });

  it('retorna null si no existe', async () => {
    expect(await repo.buscarPorId('no-existe')).toBeNull();
  });

  it('buscarTodos retorna todos', async () => {
    await repo.guardar(productoBase('1'));
    await repo.guardar(productoBase('2'));
    expect(await repo.buscarTodos()).toHaveLength(2);
  });

  it('buscarPorCategoria filtra correctamente', async () => {
    await repo.guardar(productoBase('1'));
    const p2 = new Producto('2', 'Micro', 'LG', 'COCINA', new Precio(450), 3, new StockMinimo(2));
    await repo.guardar(p2);
    expect(await repo.buscarPorCategoria('COCINA')).toHaveLength(1);
    expect(await repo.buscarPorCategoria('LINEA_BLANCA')).toHaveLength(1);
  });

  it('buscarPorTermino busca por nombre y marca', async () => {
    await repo.guardar(productoBase('1'));
    expect(await repo.buscarPorTermino('lavadora')).toHaveLength(1);
    expect(await repo.buscarPorTermino('whirlpool')).toHaveLength(1);
    expect(await repo.buscarPorTermino('inexistente')).toHaveLength(0);
  });

  it('buscarBajoStock filtra correctamente', async () => {
    await repo.guardar(productoBase('1', 2, 5)); // bajo stock
    await repo.guardar(productoBase('2', 10, 5)); // ok
    expect(await repo.buscarBajoStock()).toHaveLength(1);
  });

  it('eliminar borra el producto', async () => {
    await repo.guardar(productoBase('1'));
    await repo.eliminar('1');
    expect(await repo.existe('1')).toBe(false);
  });

  it('eliminar retorna false si no existe', async () => {
    expect(await repo.eliminar('no-existe')).toBe(false);
  });

  it('existe retorna true/false correctamente', async () => {
    await repo.guardar(productoBase('1'));
    expect(await repo.existe('1')).toBe(true);
    expect(await repo.existe('99')).toBe(false);
  });
});

describe('Adaptador: ValidadorMovimiento', () => {
  const validador = new ValidadorMovimiento();

  it('rechaza entrada en producto inactivo', () => {
    const p = productoBase();
    p.desactivar();
    expect(() => validador.validar(p, new MovimientoStock('m', 'ENTRADA', 1, 'Test')))
      .toThrow(MovimientoInvalidoException);
  });

  it('rechaza cantidad 0', () => {
    const p = productoBase();
    expect(() => validador.validar(p, new MovimientoStock('m', 'ENTRADA', 0, 'Test')))
      .toThrow(MovimientoInvalidoException);
  });

  it('rechaza motivo vacío', () => {
    const p = productoBase();
    expect(() => validador.validar(p, new MovimientoStock('m', 'ENTRADA', 1, '')))
      .toThrow(MovimientoInvalidoException);
  });

  it('acepta movimiento válido', () => {
    const p = productoBase();
    expect(() => validador.validar(p, new MovimientoStock('m', 'SALIDA', 2, 'Venta'))).not.toThrow();
  });
});

describe('Adaptador: ExportadorJSON', () => {
  it('serializa productos a JSON válido', async () => {
    const repo = new ProductoRepositorioMemoria();
    await repo.guardar(productoBase('1', 5));
    const productos = await repo.buscarTodos();
    const resultado = new ExportadorJSON().exportar(productos);
    const parsed = JSON.parse(resultado);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].nombre).toBe('Lavadora');
  });
});

describe('Adaptador: ExportadorCSV', () => {
  it('genera cabecera y filas CSV', async () => {
    const repo = new ProductoRepositorioMemoria();
    await repo.guardar(productoBase('1', 5));
    const productos = await repo.buscarTodos();
    const resultado = new ExportadorCSV().exportar(productos);
    const lineas = resultado.split('\n');
    expect(lineas[0]).toContain('nombre');
    expect(lineas[1]).toContain('Lavadora');
  });
});
