import { InventarioTienda } from '../../services/InventarioTienda';
import { Producto } from '../../domain/entities/Producto';
import { MovimientoStock } from '../../domain/entities/MovimientoStock';
import { TipoMovimiento } from '../../shared/types/tienda.types';
import { MovimientoInvalidoException } from '../../exceptions/MovimientoInvalidoException';
import { esTextoValido, esNumeroPositivo } from '../../shared/utils';
import { v4 as uuidv4 } from 'uuid';

export interface DatosMovimiento {
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
}

export class RegistrarMovimientoStock {
  private _inventario: InventarioTienda;

  constructor(inventario: InventarioTienda) {
    this._inventario = inventario;
  }

  ejecutar(productoId: string, datos: DatosMovimiento): Producto {
    if (!['ENTRADA', 'SALIDA', 'AJUSTE'].includes(datos.tipo)) {
      throw new MovimientoInvalidoException(`Tipo de movimiento inválido: ${datos.tipo}`);
    }
    if (!esNumeroPositivo(datos.cantidad) || datos.cantidad <= 0) {
      throw new MovimientoInvalidoException('La cantidad debe ser un número mayor a 0');
    }
    if (!esTextoValido(datos.motivo)) {
      throw new MovimientoInvalidoException('El motivo es obligatorio');
    }

    const movimiento = new MovimientoStock(uuidv4(), datos.tipo, datos.cantidad, datos.motivo);
    return this._inventario.registrarMovimiento(productoId, movimiento);
  }
}
