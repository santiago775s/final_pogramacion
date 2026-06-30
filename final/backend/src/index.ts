import express from 'express';
import { setupSwagger } from './infrastructure/swagger/swagger.config';
import { corsMiddleware } from './infrastructure/middleware/corsMiddleware';
import { errorMiddleware } from './infrastructure/middleware/errorMiddleware';
import productosRoutes from './infrastructure/routes/productos.routes';
import inventarioRoutes from './infrastructure/routes/inventario.routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(corsMiddleware);
setupSwagger(app);
app.use('/api/productos', productosRoutes);
app.use('/api', inventarioRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`metabet-store-api corriendo en http://localhost:${PORT}`);
  console.log(`Swagger UI en http://localhost:${PORT}/api-docs`);
});
