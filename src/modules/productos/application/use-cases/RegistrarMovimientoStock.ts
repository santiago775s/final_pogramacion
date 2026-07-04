import { v4 as uuidv4 } from 'uuid';
import { IProductoRepositorio } from '../../domain/ports/IProductoRepositorio';
import { IValidadorMovimiento } from '../../domain/ports/IValidadorMovimiento';
import { Producto } from '../../domain/entities/Producto';
import { MovimientoStock } from '../../domain/entities/MovimientoStock';
import { TipoMovimiento } from '../../../../shared/types';
import { MovimientoInvalidoException, ProductoNoEncontradoException } from '../../../../shared/exceptions';
import { esTextoValido, esNumeroPositivo } from '../../../../shared/utils';

export interface RegistrarMovimientoDTO {
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
}

export class RegistrarMovimientoStock {
  constructor(
    private readonly _repositorio: IProductoRepositorio,
    private readonly _validador: IValidadorMovimiento
  ) {}

  async ejecutar(productoId: string, datos: RegistrarMovimientoDTO): Promise<Producto> {
    if (!['ENTRADA', 'SALIDA', 'AJUSTE'].includes(datos.tipo)) {
      throw new MovimientoInvalidoException(`Tipo de movimiento inválido: ${datos.tipo}`);
    }
    if (!esNumeroPositivo(datos.cantidad) || datos.cantidad <= 0) {
      throw new MovimientoInvalidoException('La cantidad debe ser un número mayor a 0');
    }
    if (!esTextoValido(datos.motivo)) {
      throw new MovimientoInvalidoException('El motivo es obligatorio');
    }

    const producto = await this._repositorio.buscarPorId(productoId);
    if (!producto) throw new ProductoNoEncontradoException(productoId);

    const movimiento = new MovimientoStock(uuidv4(), datos.tipo, datos.cantidad, datos.motivo);
    this._validador.validar(producto, movimiento);
    producto.registrarMovimiento(movimiento);

    await this._repositorio.guardar(producto);
    return producto;
  }
}
