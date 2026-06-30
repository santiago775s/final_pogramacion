import { MovimientoStock } from '../../src/domain/entities/MovimientoStock';

describe('MovimientoStock', () => {
  it('se crea con los datos correctos', () => {
    const fecha = new Date('2026-01-01');
    const movimiento = new MovimientoStock('m1', 'ENTRADA', 10, 'Compra a proveedor', fecha);
    expect(movimiento.id).toBe('m1');
    expect(movimiento.tipo).toBe('ENTRADA');
    expect(movimiento.cantidad).toBe(10);
    expect(movimiento.motivo).toBe('Compra a proveedor');
    expect(movimiento.fecha).toBe(fecha);
  });

  it('usa la fecha actual si no se especifica', () => {
    const antes = new Date();
    const movimiento = new MovimientoStock('m1', 'SALIDA', 1, 'Venta');
    expect(movimiento.fecha.getTime()).toBeGreaterThanOrEqual(antes.getTime());
  });

  it('limpia sus datos correctamente', () => {
    const movimiento = new MovimientoStock('m1', 'SALIDA', 5, 'Venta');
    movimiento.limpiar();
    expect(movimiento.cantidad).toBe(0);
    expect(movimiento.motivo).toBe('');
  });

  it('serializa a JSON correctamente', () => {
    const fecha = new Date('2026-01-01T00:00:00.000Z');
    const movimiento = new MovimientoStock('m1', 'AJUSTE', 7, 'Conteo físico', fecha);
    expect(movimiento.toJSON()).toEqual({
      id: 'm1',
      tipo: 'AJUSTE',
      cantidad: 7,
      motivo: 'Conteo físico',
      fecha: fecha.toISOString()
    });
  });
});
