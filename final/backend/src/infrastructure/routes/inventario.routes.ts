import { Router } from 'express';
import { InventarioController } from '../controllers/InventarioController';

const router = Router();

// Movimientos de stock sobre un producto: POST /api/productos/:id/movimientos
router.post('/productos/:id/movimientos', InventarioController.registrarMovimiento);

// Inventario general: GET /api/inventario/...
router.get('/inventario/resumen', InventarioController.resumen);
router.get('/inventario/bajo-stock', InventarioController.bajoStock);
router.get('/inventario/exportar', InventarioController.exportar);
router.get('/inventario/historial', InventarioController.historial);
router.get('/inventario/validar', InventarioController.validar);
router.get('/inventario/resumen-categorias', InventarioController.resumenPorCategoria);

export default router;
