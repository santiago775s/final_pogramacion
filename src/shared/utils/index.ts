export function redondearMoneda(valor: number): number {
  return Math.round(valor * 100) / 100;
}

export function esTextoValido(texto: unknown): texto is string {
  return typeof texto === 'string' && texto.trim().length > 0;
}

export function esNumeroPositivo(valor: unknown): valor is number {
  return typeof valor === 'number' && !Number.isNaN(valor) && valor >= 0;
}
