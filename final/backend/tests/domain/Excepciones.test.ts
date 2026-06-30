import { StockInsuficienteException } from '../../src/exceptions/StockInsuficienteException';
import { ProductoInvalidoException } from '../../src/exceptions/ProductoInvalidoException';
import { MovimientoInvalidoException } from '../../src/exceptions/MovimientoInvalidoException';

describe('Excepciones', () => {
  it('StockInsuficienteException tiene el formato correcto', () => {
    const err = new StockInsuficienteException('sin stock');
    expect(err.message).toBe('[STOCK] sin stock');
    expect(err.name).toBe('StockInsuficienteException');
    expect(err).toBeInstanceOf(Error);
  });

  it('ProductoInvalidoException tiene el formato correcto', () => {
    const err = new ProductoInvalidoException('nombre requerido');
    expect(err.message).toBe('[PRODUCTO] nombre requerido');
    expect(err.name).toBe('ProductoInvalidoException');
  });

  it('MovimientoInvalidoException tiene el formato correcto', () => {
    const err = new MovimientoInvalidoException('cantidad inválida');
    expect(err.message).toBe('[MOVIMIENTO] cantidad inválida');
    expect(err.name).toBe('MovimientoInvalidoException');
  });
});
