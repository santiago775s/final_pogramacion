import { redondearMoneda, esTextoValido, esNumeroPositivo } from '../../src/shared/utils';

describe('shared/utils', () => {
  it('redondearMoneda redondea a 2 decimales', () => {
    expect(redondearMoneda(10.005)).toBe(10.01);
    expect(redondearMoneda(10.001)).toBe(10);
  });

  it('esTextoValido valida strings no vacíos', () => {
    expect(esTextoValido('hola')).toBe(true);
    expect(esTextoValido('   ')).toBe(false);
    expect(esTextoValido('')).toBe(false);
    expect(esTextoValido(123)).toBe(false);
  });

  it('esNumeroPositivo valida números mayores o iguales a 0', () => {
    expect(esNumeroPositivo(5)).toBe(true);
    expect(esNumeroPositivo(0)).toBe(true);
    expect(esNumeroPositivo(-1)).toBe(false);
    expect(esNumeroPositivo(NaN)).toBe(false);
    expect(esNumeroPositivo('5')).toBe(false);
  });
});
