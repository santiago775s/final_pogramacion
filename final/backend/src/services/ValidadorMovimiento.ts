import { Producto } from '../domain/entities/Producto';
import { MovimientoStock } from '../domain/entities/MovimientoStock';
import { IValidadorMovimiento } from '../domain/interfaces/IValidadorMovimiento';
import { MovimientoInvalidoException } from '../exceptions/MovimientoInvalidoException';

export class ValidadorMovimiento implements IValidadorMovimiento {
  validar(producto: Producto, movimiento: MovimientoStock): void {
    if (!producto.activo && movimiento.tipo === 'ENTRADA') {
      throw new MovimientoInvalidoException(
        `No se puede registrar entrada de stock para "${producto.nombre}" porque está inactivo`
      );
    }

    if (movimiento.cantidad <= 0) {
      throw new MovimientoInvalidoException('La cantidad debe ser un número mayor a 0');
    }

    if (!movimiento.motivo || movimiento.motivo.trim().length === 0) {
      throw new MovimientoInvalidoException('El movimiento debe incluir un motivo');
    }
  }
}
