import { Router } from 'express';
import { ProductosController } from '../controllers/ProductosController';

const router = Router();

// Productos CRUD
router.get('/', ProductosController.listar);
router.post('/', ProductosController.crear);
router.get('/buscar', ProductosController.buscar);
router.get('/bajo-stock', ProductosController.bajoStock);
router.get('/resumen', ProductosController.resumen);
router.get('/exportar', ProductosController.exportar);
router.get('/categoria/:categoria', ProductosController.filtrarCategoria);
router.get('/:id', ProductosController.obtener);
router.patch('/:id', ProductosController.actualizar);
router.delete('/:id', ProductosController.eliminar);

// Movimientos de stock
router.post('/:id/movimientos', ProductosController.registrarMovimiento);

export default router;
