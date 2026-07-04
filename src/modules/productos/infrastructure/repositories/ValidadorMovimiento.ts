import { IValidadorMovimiento } from '../../domain/ports/IValidadorMovimiento';
import { Producto } from '../../domain/entities/Producto';
import { MovimientoStock } from '../../domain/entities/MovimientoStock';
import { MovimientoInvalidoException } from '../../../../shared/exceptions';

export class ValidadorMovimiento implements IValidadorMovimiento {
  validar(producto: Producto, movimiento: MovimientoStock): void {
    if (!producto.activo && movimiento.tipo === 'ENTRADA') {
      throw new MovimientoInvalidoException(
        `No se puede registrar una entrada de stock para "${producto.nombre}" porque está inactivo`
      );
    }
    if (movimiento.cantidad <= 0) {
      throw new MovimientoInvalidoException('La cantidad debe ser mayor a 0');
    }
    if (!movimiento.motivo || movimiento.motivo.trim().length === 0) {
      throw new MovimientoInvalidoException('El movimiento debe incluir un motivo');
    }
  }
}
