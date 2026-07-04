import { ProductoRepositorioMemoria } from '../../../../../src/modules/productos/infrastructure/repositories/ProductoRepositorioMemoria';
import { ValidadorMovimiento } from '../../../../../src/modules/productos/infrastructure/repositories/ValidadorMovimiento';
import { ExportadorJSON } from '../../../../../src/modules/productos/infrastructure/repositories/ExportadorJSON';
import { ExportadorCSV } from '../../../../../src/modules/productos/infrastructure/repositories/ExportadorCSV';
import { CrearProducto } from '../../../../../src/modules/productos/application/use-cases/CrearProducto';
import { ListarProductos } from '../../../../../src/modules/productos/application/use-cases/ListarProductos';
import { BuscarProducto } from '../../../../../src/modules/productos/application/use-cases/BuscarProducto';
import { ActualizarProducto } from '../../../../../src/modules/productos/application/use-cases/ActualizarProducto';
import { EliminarProducto } from '../../../../../src/modules/productos/application/use-cases/EliminarProducto';
import { RegistrarMovimientoStock } from '../../../../../src/modules/productos/application/use-cases/RegistrarMovimientoStock';
import { ObtenerResumen } from '../../../../../src/modules/productos/application/use-cases/ObtenerResumen';
import { ExportarProductos } from '../../../../../src/modules/productos/application/use-cases/ExportarProductos';
import {
  ProductoInvalidoException,
  ProductoNoEncontradoException,
  MovimientoInvalidoException,
  StockInsuficienteException,
} from '../../../../../src/shared/exceptions';
import { PilaHistorial } from '../../../../../src/shared/generics/PilaHistorial';

function crearRepo() { return new ProductoRepositorioMemoria(); }
const validador = new ValidadorMovimiento();

describe('Caso de uso: CrearProducto', () => {
  it('crea un producto válido', async () => {
    const repo = crearRepo();
    const uc = new CrearProducto(repo);
    const p = await uc.ejecutar({ nombre: 'Lavadora', marca: 'Whirlpool', categoria: 'LINEA_BLANCA', precio: 1800, stockInicial: 5 });
    expect(p.nombre).toBe('Lavadora');
    expect(p.stock).toBe(5);
    expect(await repo.buscarPorId(p.id)).not.toBeNull();
  });

  it('rechaza nombre vacío', async () => {
    await expect(new CrearProducto(crearRepo()).ejecutar({ nombre: '', marca: 'X', categoria: 'COCINA', precio: 100 }))
      .rejects.toThrow(ProductoInvalidoException);
  });

  it('rechaza marca vacía', async () => {
    await expect(new CrearProducto(crearRepo()).ejecutar({ nombre: 'X', marca: '', categoria: 'COCINA', precio: 100 }))
      .rejects.toThrow(ProductoInvalidoException);
  });

  it('rechaza categoría inválida', async () => {
    await expect(new CrearProducto(crearRepo()).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'INVALIDA' as any, precio: 100 }))
      .rejects.toThrow(ProductoInvalidoException);
  });

  it('rechaza precio 0', async () => {
    await expect(new CrearProducto(crearRepo()).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 0 }))
      .rejects.toThrow(ProductoInvalidoException);
  });

  it('usa stockMinimo por defecto de 5', async () => {
    const p = await new CrearProducto(crearRepo()).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    expect(p.stockMinimo.valor).toBe(5);
  });
});

describe('Caso de uso: ListarProductos', () => {
  it('retorna lista vacía', async () => {
    expect(await new ListarProductos(crearRepo()).ejecutar()).toEqual([]);
  });

  it('retorna todos los productos', async () => {
    const repo = crearRepo();
    await new CrearProducto(repo).ejecutar({ nombre: 'A', marca: 'M', categoria: 'COCINA', precio: 100 });
    await new CrearProducto(repo).ejecutar({ nombre: 'B', marca: 'M', categoria: 'COCINA', precio: 200 });
    expect(await new ListarProductos(repo).ejecutar()).toHaveLength(2);
  });
});

describe('Caso de uso: BuscarProducto', () => {
  it('encuentra por id', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'Microondas', marca: 'LG', categoria: 'COCINA', precio: 450 });
    const encontrado = await new BuscarProducto(repo).ejecutarPorId(p.id);
    expect(encontrado.nombre).toBe('Microondas');
  });

  it('lanza ProductoNoEncontradoException si no existe', async () => {
    await expect(new BuscarProducto(crearRepo()).ejecutarPorId('no-existe')).rejects.toThrow(ProductoNoEncontradoException);
  });

  it('busca por término', async () => {
    const repo = crearRepo();
    await new CrearProducto(repo).ejecutar({ nombre: 'Pava Eléctrica', marca: 'Oster', categoria: 'PEQUENOS_ELECTRODOMESTICOS', precio: 80 });
    const resultados = await new BuscarProducto(repo).ejecutarPorTermino('pava');
    expect(resultados).toHaveLength(1);
  });
});

describe('Caso de uso: ActualizarProducto', () => {
  it('actualiza nombre y precio', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'Licuadora', marca: 'Oster', categoria: 'PEQUENOS_ELECTRODOMESTICOS', precio: 120 });
    const actualizado = await new ActualizarProducto(repo).ejecutar(p.id, { nombre: 'Licuadora Pro', precio: 149.99 });
    expect(actualizado.nombre).toBe('Licuadora Pro');
    expect(actualizado.precio.valor).toBe(149.99);
  });

  it('lanza error si el producto no existe', async () => {
    await expect(new ActualizarProducto(crearRepo()).ejecutar('no-existe', { nombre: 'X' }))
      .rejects.toThrow(ProductoNoEncontradoException);
  });

  it('rechaza precio inválido', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    await expect(new ActualizarProducto(repo).ejecutar(p.id, { precio: -10 }))
      .rejects.toThrow(ProductoInvalidoException);
  });
});

describe('Caso de uso: EliminarProducto', () => {
  it('elimina un producto existente', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    await new EliminarProducto(repo).ejecutar(p.id);
    expect(await repo.existe(p.id)).toBe(false);
  });

  it('lanza error si no existe', async () => {
    await expect(new EliminarProducto(crearRepo()).ejecutar('no-existe'))
      .rejects.toThrow(ProductoNoEncontradoException);
  });
});

describe('Caso de uso: RegistrarMovimientoStock', () => {
  it('registra una entrada de stock', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100, stockInicial: 5 });
    const actualizado = await new RegistrarMovimientoStock(repo, validador).ejecutar(p.id, { tipo: 'ENTRADA', cantidad: 5, motivo: 'Reposición' });
    expect(actualizado.stock).toBe(10);
  });

  it('registra una salida de stock', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100, stockInicial: 10 });
    const actualizado = await new RegistrarMovimientoStock(repo, validador).ejecutar(p.id, { tipo: 'SALIDA', cantidad: 3, motivo: 'Venta' });
    expect(actualizado.stock).toBe(7);
  });

  it('lanza StockInsuficienteException si salida supera stock', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100, stockInicial: 2 });
    await expect(new RegistrarMovimientoStock(repo, validador).ejecutar(p.id, { tipo: 'SALIDA', cantidad: 10, motivo: 'Venta' }))
      .rejects.toThrow(StockInsuficienteException);
  });

  it('rechaza tipo inválido', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    await expect(new RegistrarMovimientoStock(repo, validador).ejecutar(p.id, { tipo: 'INVALIDO' as any, cantidad: 1, motivo: 'X' }))
      .rejects.toThrow(MovimientoInvalidoException);
  });

  it('rechaza motivo vacío', async () => {
    const repo = crearRepo();
    const p = await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    await expect(new RegistrarMovimientoStock(repo, validador).ejecutar(p.id, { tipo: 'ENTRADA', cantidad: 1, motivo: '' }))
      .rejects.toThrow(MovimientoInvalidoException);
  });
});

describe('Caso de uso: ObtenerResumen', () => {
  it('calcula correctamente los totales', async () => {
    const repo = crearRepo();
    await new CrearProducto(repo).ejecutar({ nombre: 'A', marca: 'M', categoria: 'COCINA', precio: 100, stockInicial: 2, stockMinimo: 5 });
    await new CrearProducto(repo).ejecutar({ nombre: 'B', marca: 'M', categoria: 'COCINA', precio: 200, stockInicial: 3, stockMinimo: 1 });
    const resumen = await new ObtenerResumen(repo).ejecutar();
    expect(resumen.totalProductos).toBe(2);
    expect(resumen.totalUnidades).toBe(5);
    expect(resumen.valorTotalInventario).toBe(800);
    expect(resumen.productosBajoStock).toBe(1);
  });
});

describe('Caso de uso: ExportarProductos', () => {
  it('exporta en formato json', async () => {
    const repo = crearRepo();
    await new CrearProducto(repo).ejecutar({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 100 });
    const resultado = await new ExportarProductos(repo, new ExportadorJSON(), new ExportadorCSV()).ejecutar('json');
    expect(JSON.parse(resultado)).toHaveLength(1);
  });

  it('exporta en formato csv', async () => {
    const repo = crearRepo();
    await new CrearProducto(repo).ejecutar({ nombre: 'Cafetera', marca: 'Oster', categoria: 'COCINA', precio: 80 });
    const resultado = await new ExportarProductos(repo, new ExportadorJSON(), new ExportadorCSV()).ejecutar('csv');
    expect(resultado).toContain('Cafetera');
  });

  it('rechaza formato inválido', async () => {
    const repo = crearRepo();
    await expect(new ExportarProductos(repo, new ExportadorJSON(), new ExportadorCSV()).ejecutar('xml' as any))
      .rejects.toThrow(ProductoInvalidoException);
  });
});

describe('Genérico: PilaHistorial<T>', () => {
  it('lanza error si límite es 0', () => {
    expect(() => new PilaHistorial(0)).toThrow();
  });

  it('push y pop funcionan correctamente', () => {
    const pila = new PilaHistorial<number>(5);
    pila.push(1); pila.push(2);
    expect(pila.pop()).toBe(2);
  });

  it('respeta el límite FIFO', () => {
    const pila = new PilaHistorial<number>(2);
    pila.push(1); pila.push(2); pila.push(3);
    expect(pila.obtenerTodos()).toEqual([2, 3]);
  });

  it('peek no elimina el elemento', () => {
    const pila = new PilaHistorial<string>();
    pila.push('a');
    expect(pila.peek()).toBe('a');
    expect(pila.tamano()).toBe(1);
  });

  it('limpiar vacía la pila', () => {
    const pila = new PilaHistorial<string>();
    pila.push('a');
    pila.limpiar();
    expect(pila.estaVacia()).toBe(true);
  });
});
