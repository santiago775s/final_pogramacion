import request from 'supertest';
import express from 'express';
import productosRoutes from '../../../../src/modules/productos/infrastructure/routes/productos.routes';
import { errorMiddleware } from '../../../../src/modules/productos/infrastructure/middleware/errorMiddleware';
import { productoRepositorio } from '../../../../src/modules/productos/infrastructure/container';

const app = express();
app.use(express.json());
app.use('/api/productos', productosRoutes);
app.use(errorMiddleware);

beforeEach(() => {
  productoRepositorio.limpiarParaTests();
});

async function crearProductoBase(overrides: Record<string, any> = {}) {
  const res = await request(app).post('/api/productos').send({
    nombre: 'Lavadora Inverter',
    marca: 'Whirlpool',
    categoria: 'LINEA_BLANCA',
    precio: 1800,
    stockInicial: 10,
    stockMinimo: 3,
    ...overrides,
  });
  return res.body.data;
}

describe('E2E API — GET /api/productos', () => {
  it('retorna lista vacía inicialmente', async () => {
    const res = await request(app).get('/api/productos');
    expect(res.status).toBe(200);
    expect(res.body.data).toEqual([]);
  });

  it('retorna los productos creados', async () => {
    await crearProductoBase();
    const res = await request(app).get('/api/productos');
    expect(res.body.data).toHaveLength(1);
  });
});

describe('E2E API — POST /api/productos', () => {
  it('crea un producto correctamente', async () => {
    const res = await request(app).post('/api/productos').send({
      nombre: 'Refrigerador No Frost',
      marca: 'Samsung',
      categoria: 'LINEA_BLANCA',
      precio: 2500,
      stockInicial: 5,
    });
    expect(res.status).toBe(201);
    expect(res.body.data.nombre).toBe('Refrigerador No Frost');
    expect(res.body.data.stock).toBe(5);
    expect(res.body.data.id).toBeDefined();
  });

  it('retorna 400 si el nombre está vacío', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: '', marca: 'Samsung', categoria: 'LINEA_BLANCA', precio: 100 });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('retorna 400 si el precio es 0', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: 'X', marca: 'Y', categoria: 'COCINA', precio: 0 });
    expect(res.status).toBe(400);
  });

  it('retorna 400 si la categoría es inválida', async () => {
    const res = await request(app).post('/api/productos').send({ nombre: 'X', marca: 'Y', categoria: 'NO_EXISTE', precio: 100 });
    expect(res.status).toBe(400);
  });
});

describe('E2E API — GET /api/productos/:id', () => {
  it('retorna el producto por id', async () => {
    const creado = await crearProductoBase();
    const res = await request(app).get(`/api/productos/${creado.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(creado.id);
  });

  it('retorna 404 si no existe', async () => {
    const res = await request(app).get('/api/productos/no-existe');
    expect(res.status).toBe(404);
  });
});

describe('E2E API — PATCH /api/productos/:id', () => {
  it('actualiza nombre y precio', async () => {
    const creado = await crearProductoBase();
    const res = await request(app).patch(`/api/productos/${creado.id}`).send({ nombre: 'Lavadora Premium', precio: 2200 });
    expect(res.status).toBe(200);
    expect(res.body.data.nombre).toBe('Lavadora Premium');
    expect(res.body.data.precio).toBe(2200);
  });

  it('retorna 404 si el producto no existe', async () => {
    const res = await request(app).patch('/api/productos/no-existe').send({ nombre: 'X' });
    expect(res.status).toBe(404);
  });
});

describe('E2E API — DELETE /api/productos/:id', () => {
  it('elimina el producto', async () => {
    const creado = await crearProductoBase();
    const res = await request(app).delete(`/api/productos/${creado.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.eliminado).toBe(true);
    const check = await request(app).get(`/api/productos/${creado.id}`);
    expect(check.status).toBe(404);
  });

  it('retorna 404 si no existe', async () => {
    const res = await request(app).delete('/api/productos/no-existe');
    expect(res.status).toBe(404);
  });
});

describe('E2E API — POST /api/productos/:id/movimientos', () => {
  it('registra una entrada de stock', async () => {
    const creado = await crearProductoBase({ stockInicial: 5 });
    const res = await request(app).post(`/api/productos/${creado.id}/movimientos`).send({ tipo: 'ENTRADA', cantidad: 5, motivo: 'Reposición' });
    expect(res.status).toBe(200);
    expect(res.body.data.stock).toBe(10);
  });

  it('registra una salida de stock', async () => {
    const creado = await crearProductoBase({ stockInicial: 10 });
    const res = await request(app).post(`/api/productos/${creado.id}/movimientos`).send({ tipo: 'SALIDA', cantidad: 3, motivo: 'Venta' });
    expect(res.status).toBe(200);
    expect(res.body.data.stock).toBe(7);
  });

  it('retorna 400 si no hay stock suficiente', async () => {
    const creado = await crearProductoBase({ stockInicial: 2 });
    const res = await request(app).post(`/api/productos/${creado.id}/movimientos`).send({ tipo: 'SALIDA', cantidad: 100, motivo: 'Venta' });
    expect(res.status).toBe(400);
    expect(res.body.error).toContain('STOCK');
  });

  it('retorna 400 si el motivo está vacío', async () => {
    const creado = await crearProductoBase();
    const res = await request(app).post(`/api/productos/${creado.id}/movimientos`).send({ tipo: 'ENTRADA', cantidad: 1, motivo: '' });
    expect(res.status).toBe(400);
  });
});

describe('E2E API — Búsqueda y filtros', () => {
  it('GET /buscar?q= filtra por nombre', async () => {
    await crearProductoBase({ nombre: 'Pava Eléctrica' });
    const res = await request(app).get('/api/productos/buscar?q=pava');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('GET /categoria/:cat filtra por categoría', async () => {
    await crearProductoBase({ categoria: 'CLIMATIZACION', nombre: 'Aire Acondicionado' });
    const res = await request(app).get('/api/productos/categoria/CLIMATIZACION');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('GET /bajo-stock retorna productos con stock bajo', async () => {
    await crearProductoBase({ stockInicial: 1, stockMinimo: 5 });
    const res = await request(app).get('/api/productos/bajo-stock');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it('GET /resumen calcula totales', async () => {
    await crearProductoBase({ precio: 1000, stockInicial: 3 });
    const res = await request(app).get('/api/productos/resumen');
    expect(res.status).toBe(200);
    expect(res.body.data.totalProductos).toBe(1);
    expect(res.body.data.totalUnidades).toBe(3);
    expect(res.body.data.valorTotalInventario).toBe(3000);
  });

  it('GET /exportar?formato=json exporta correctamente', async () => {
    await crearProductoBase();
    const res = await request(app).get('/api/productos/exportar?formato=json');
    expect(res.status).toBe(200);
    expect(res.body.formato).toBe('json');
  });

  it('GET /exportar?formato=csv exporta correctamente', async () => {
    await crearProductoBase();
    const res = await request(app).get('/api/productos/exportar?formato=csv');
    expect(res.status).toBe(200);
    expect(res.body.formato).toBe('csv');
  });
});
