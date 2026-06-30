export type CategoriaProducto =
  | 'LINEA_BLANCA'
  | 'CLIMATIZACION'
  | 'COCINA'
  | 'PEQUENOS_ELECTRODOMESTICOS'
  | 'ENTRETENIMIENTO'
  | 'CUIDADO_PERSONAL';

export type TipoMovimiento = 'ENTRADA' | 'SALIDA' | 'AJUSTE';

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

export interface MovimientoStockDTO {
  id: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
  fecha: string;
}

export interface Cambio {
  tipo: 'agregar_producto' | 'eliminar_producto' | 'movimiento_stock' | 'actualizar_producto';
  entidadId: string;
  timestamp: Date;
}

export interface ResumenInventarioDTO {
  totalProductos: number;
  totalUnidades: number;
  valorTotalInventario: number;
  productosBajoStock: number;
}
