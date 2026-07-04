export type CategoriaProducto =
  | 'LINEA_BLANCA'
  | 'CLIMATIZACION'
  | 'COCINA'
  | 'PEQUENOS_ELECTRODOMESTICOS'
  | 'ENTRETENIMIENTO'
  | 'CUIDADO_PERSONAL';

export type TipoMovimiento = 'ENTRADA' | 'SALIDA' | 'AJUSTE';

export interface MovimientoStockDTO {
  id: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
  fecha: string;
}

export interface ProductoDTO {
  id: string;
  nombre: string;
  marca: string;
  categoria: CategoriaProducto;
  precio: number;
  stock: number;
  stockMinimo: number;
  descripcion: string;
  activo: boolean;
  movimientos: MovimientoStockDTO[];
  valorInventario: number;
  bajoStock: boolean;
}

export interface ResumenInventarioDTO {
  totalProductos: number;
  totalUnidades: number;
  valorTotalInventario: number;
  productosBajoStock: number;
}

export const CATEGORIAS_VALIDAS: CategoriaProducto[] = [
  'LINEA_BLANCA',
  'CLIMATIZACION',
  'COCINA',
  'PEQUENOS_ELECTRODOMESTICOS',
  'ENTRETENIMIENTO',
  'CUIDADO_PERSONAL',
];
