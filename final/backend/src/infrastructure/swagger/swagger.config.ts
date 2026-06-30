import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'MetaBet Store API',
      description: 'API REST para la gestión de inventario de electrodomésticos de MetaBet',
      version: '1.0.0',
      contact: {
        name: 'Desarrollador',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de desarrollo',
      },
    ],
    tags: [
      { name: 'Productos', description: 'Gestión del catálogo de productos (electrodomésticos)' },
      { name: 'Movimientos', description: 'Movimientos de stock (entradas, salidas, ajustes)' },
      { name: 'Inventario', description: 'Resumen, validación y exportación del inventario' },
    ],
  },
  apis: ['./src/infrastructure/swagger/*.docs.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app: Express): void {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.get('/api-docs.json', (_req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  console.log('Swagger disponible en http://localhost:3000/api-docs');
}
