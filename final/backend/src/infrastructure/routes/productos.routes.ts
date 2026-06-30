import { Router } from 'express';
import { ProductosController } from '../controllers/ProductosController';

const router = Router();

router.get('/', ProductosController.listar);
router.get('/buscar', ProductosController.buscar);
router.get('/categoria/:categoria', ProductosController.filtrarPorCategoria);
router.get('/:id', ProductosController.obtener);
router.post('/', ProductosController.crear);
router.patch('/:id', ProductosController.actualizar);
router.delete('/:id', ProductosController.eliminar);

export default router;
