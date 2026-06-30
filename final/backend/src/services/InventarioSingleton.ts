import { InventarioTienda } from './InventarioTienda';
import { ValidadorMovimiento } from './ValidadorMovimiento';

export class InventarioSingleton {
  private static _instancia: InventarioTienda | null = null;

  static obtenerInstancia(): InventarioTienda {
    if (!InventarioSingleton._instancia) {
      InventarioSingleton._instancia = new InventarioTienda(new ValidadorMovimiento());
    }
    return InventarioSingleton._instancia;
  }

  static reiniciar(): void {
    InventarioSingleton._instancia = null;
  }
}
