import { Producto } from '../entities/Producto';
import { MovimientoStock } from '../entities/MovimientoStock';

export interface IValidadorMovimiento {
  validar(producto: Producto, movimiento: MovimientoStock): void;
}
