import express from 'express';
import { corsMiddleware } from './modules/productos/infrastructure/middleware/corsMiddleware';
import { errorMiddleware } from './modules/productos/infrastructure/middleware/errorMiddleware';
import { setupSwagger } from './modules/productos/infrastructure/swagger/swagger.config';
import productosRoutes from './modules/productos/infrastructure/routes/productos.routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(corsMiddleware);

setupSwagger(app);

app.use('/api/productos', productosRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`MetaBet Store API corriendo en http://localhost:${PORT}`);
  console.log(`Swagger UI en http://localhost:${PORT}/api-docs`);
});

export default app;
