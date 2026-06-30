import request from 'supertest';
import express from 'express';
import productosRoutes from '../../src/infrastructure/routes/productos.routes';
import inventarioRoutes from '../../src/infrastructure/routes/inventario.routes';
import { errorMiddleware } from '../../src/infrastructure/middleware/errorMiddleware';
import { InventarioSingleton } from '../../src/services/InventarioSingleton';

const app = express();
app.use(express.json());
app.use('/api/productos', productosRoutes);
app.use('/api', inventarioRoutes);
app.use(errorMiddleware);

beforeEach(() => {
  InventarioSingleton.reiniciar();
});

async function crearProducto(overrides: Partial<Record<string, any>> = {}) {
  const datos = {
    nombre: 'Lavadora',
    marca: 'Whirlpool',
    categoria: 'LINEA_BLANCA',
    precio: 1800,
    stockInicial: 5,
    stockMinimo: 2,
    ...overrides
  };
  const response = await request(app).post('/api/productos').send(datos);
  return response.body.data;
}

describe('API Inventario - Integración', () => {
  test('POST /api/productos/:id/movimientos registra una entrada', async () => {
    const producto = await crearProducto();
    const response = await request(app)
      .post(`/api/productos/${producto.id}/movimientos`)
      .send({ tipo: 'ENTRADA', cantidad: 10, motivo: 'Reposición' });

    expect(response.status).toBe(200);
    expect(response.body.data.stock).toBe(15);
  });

  test('POST /api/productos/:id/movimientos rechaza salida sin stock suficiente', async () => {
    const producto = await crearProducto({ stockInicial: 1 });
    const response = await request(app)
      .post(`/api/productos/${producto.id}/movimientos`)
      .send({ tipo: 'SALIDA', cantidad: 100, motivo: 'Venta' });

    expect(response.status).toBe(400);
    expect(response.body.error).toContain('STOCK');
  });

  test('GET /api/inventario/resumen retorna totales correctos', async () => {
    await crearProducto({ nombre: 'Lavadora', precio: 1000, stockInicial: 2 });
    await crearProducto({ nombre: 'Refrigerador', precio: 2000, stockInicial: 3 });

    const response = await request(app).get('/api/inventario/resumen');
    expect(response.status).toBe(200);
    expect(response.body.data.totalProductos).toBe(2);
    expect(response.body.data.totalUnidades).toBe(5);
  });

  test('GET /api/inventario/bajo-stock retorna productos con poco stock', async () => {
    await crearProducto({ nombre: 'Producto bajo', stockInicial: 1, stockMinimo: 5 });
    const response = await request(app).get('/api/inventario/bajo-stock');
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/inventario/exportar?formato=json exporta correctamente', async () => {
    await crearProducto();
    const response = await request(app).get('/api/inventario/exportar?formato=json');
    expect(response.status).toBe(200);
    expect(response.body.formato).toBe('json');
  });

  test('GET /api/inventario/historial retorna el historial de cambios', async () => {
    await crearProducto();
    const response = await request(app).get('/api/inventario/historial');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/inventario/validar ejecuta el worker y retorna resultado válido', async () => {
    await crearProducto();
    const response = await request(app).get('/api/inventario/validar');
    expect(response.status).toBe(200);
    expect(response.body.data.exito).toBe(true);
    expect(response.body.data.resultado.valido).toBe(true);
  }, 10000);
});
