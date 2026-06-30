import { PilaHistorial } from '../../src/generics/PilaHistorial';

describe('PilaHistorial', () => {
  it('lanza error si el límite es menor o igual a 0', () => {
    expect(() => new PilaHistorial(0)).toThrow('El límite debe ser mayor a 0');
  });

  it('agrega elementos correctamente', () => {
    const pila = new PilaHistorial<number>(5);
    pila.push(1);
    pila.push(2);
    expect(pila.tamano()).toBe(2);
  });

  it('respeta el límite tipo FIFO', () => {
    const pila = new PilaHistorial<number>(2);
    pila.push(1);
    pila.push(2);
    pila.push(3);
    expect(pila.obtenerTodos()).toEqual([2, 3]);
  });

  it('pop retorna el último elemento y lo elimina', () => {
    const pila = new PilaHistorial<string>();
    pila.push('a');
    pila.push('b');
    expect(pila.pop()).toBe('b');
    expect(pila.tamano()).toBe(1);
  });

  it('peek retorna el último elemento sin eliminarlo', () => {
    const pila = new PilaHistorial<string>();
    pila.push('a');
    expect(pila.peek()).toBe('a');
    expect(pila.tamano()).toBe(1);
  });

  it('peek retorna undefined si está vacía', () => {
    const pila = new PilaHistorial<string>();
    expect(pila.peek()).toBeUndefined();
  });

  it('estaVacia funciona correctamente', () => {
    const pila = new PilaHistorial<string>();
    expect(pila.estaVacia()).toBe(true);
    pila.push('a');
    expect(pila.estaVacia()).toBe(false);
  });

  it('limpia todos los elementos', () => {
    const pila = new PilaHistorial<string>();
    pila.push('a');
    pila.limpiar();
    expect(pila.tamano()).toBe(0);
  });
});
