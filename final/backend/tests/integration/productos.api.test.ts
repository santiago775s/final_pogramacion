import request from 'supertest';
import express from 'express';
import productosRoutes from '../../src/infrastructure/routes/productos.routes';
import { errorMiddleware } from '../../src/infrastructure/middleware/errorMiddleware';
import { InventarioSingleton } from '../../src/services/InventarioSingleton';

const app = express();
app.use(express.json());
app.use('/api/productos', productosRoutes);
app.use(errorMiddleware);

beforeEach(() => {
  InventarioSingleton.reiniciar();
});

describe('API Productos - Integración', () => {
  test('GET /api/productos debe retornar array', async () => {
    const response = await request(app).get('/api/productos');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.data)).toBe(true);
  });

  test('POST /api/productos debe crear un producto', async () => {
    const response = await request(app)
      .post('/api/productos')
      .send({ nombre: 'Refrigerador', marca: 'Samsung', categoria: 'LINEA_BLANCA', precio: 2500, stockInicial: 10 });

    expect(response.status).toBe(201);
    expect(response.body.data.nombre).toBe('Refrigerador');
    expect(response.body.data.stock).toBe(10);
    expect(response.body.data.id).toBeDefined();
  });

  test('POST /api/productos con datos inválidos retorna 400', async () => {
    const response = await request(app)
      .post('/api/productos')
      .send({ nombre: '', marca: 'Samsung', categoria: 'LINEA_BLANCA', precio: 2500 });

    expect(response.status).toBe(400);
    expect(response.body.error).toBeDefined();
  });

  test('GET /api/productos/:id retorna el producto creado', async () => {
    const crear = await request(app)
      .post('/api/productos')
      .send({ nombre: 'Microondas', marca: 'LG', categoria: 'COCINA', precio: 450, stockInicial: 5 });

    const id = crear.body.data.id;
    const response = await request(app).get(`/api/productos/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(id);
  });

  test('GET /api/productos/:id con id inexistente retorna 404', async () => {
    const response = await request(app).get('/api/productos/no-existe');
    expect(response.status).toBe(404);
  });

  test('PATCH /api/productos/:id actualiza el producto', async () => {
    const crear = await request(app)
      .post('/api/productos')
      .send({ nombre: 'Microondas', marca: 'LG', categoria: 'COCINA', precio: 450, stockInicial: 5 });

    const id = crear.body.data.id;
    const response = await request(app).patch(`/api/productos/${id}`).send({ precio: 499 });

    expect(response.status).toBe(200);
    expect(response.body.data.precio).toBe(499);
  });

  test('DELETE /api/productos/:id elimina el producto', async () => {
    const crear = await request(app)
      .post('/api/productos')
      .send({ nombre: 'Licuadora', marca: 'Oster', categoria: 'PEQUENOS_ELECTRODOMESTICOS', precio: 120, stockInicial: 3 });

    const id = crear.body.data.id;
    const response = await request(app).delete(`/api/productos/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.data.eliminado).toBe(true);
  });

  test('GET /api/productos/buscar?q= filtra por nombre o marca', async () => {
    await request(app)
      .post('/api/productos')
      .send({ nombre: 'Pava eléctrica', marca: 'Philips', categoria: 'PEQUENOS_ELECTRODOMESTICOS', precio: 80 });

    const response = await request(app).get('/api/productos/buscar?q=pava');
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  test('GET /api/productos/categoria/:categoria filtra correctamente', async () => {
    await request(app)
      .post('/api/productos')
      .send({ nombre: 'Aire Acondicionado', marca: 'LG', categoria: 'CLIMATIZACION', precio: 3200 });

    const response = await request(app).get('/api/productos/categoria/CLIMATIZACION');
    expect(response.status).toBe(200);
    expect(response.body.data.length).toBeGreaterThan(0);
  });
});
