import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MetaBet Store API',
      description: 'Sistema de gestión de inventario de electrodomésticos — Arquitectura Hexagonal + DDD',
      version: '2.0.0',
    },
    servers: [{ url: 'http://localhost:3000/api', description: 'Servidor de desarrollo' }],
    tags: [
      { name: 'Productos', description: 'Catálogo y gestión de electrodomésticos' },
      { name: 'Movimientos', description: 'Entradas, salidas y ajustes de stock' },
      { name: 'Inventario', description: 'Resumen y exportación del inventario' },
    ],
  },
  apis: ['./src/modules/productos/infrastructure/swagger/*.docs.ts'],
};

export function setupSwagger(app: Express): void {
  const spec = swaggerJsdoc(options);
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
  app.get('/api-docs.json', (_req, res) => res.json(spec));
  console.log('Swagger disponible en http://localhost:3000/api-docs');
}
