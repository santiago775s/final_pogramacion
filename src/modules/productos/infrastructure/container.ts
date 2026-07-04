import { ProductoRepositorioMemoria } from './repositories/ProductoRepositorioMemoria';
import { ValidadorMovimiento } from './repositories/ValidadorMovimiento';
import { ExportadorJSON } from './repositories/ExportadorJSON';
import { ExportadorCSV } from './repositories/ExportadorCSV';
import { CrearProducto } from '../application/use-cases/CrearProducto';
import { ListarProductos } from '../application/use-cases/ListarProductos';
import { BuscarProducto } from '../application/use-cases/BuscarProducto';
import { ActualizarProducto } from '../application/use-cases/ActualizarProducto';
import { EliminarProducto } from '../application/use-cases/EliminarProducto';
import { RegistrarMovimientoStock } from '../application/use-cases/RegistrarMovimientoStock';
import { ObtenerResumen } from '../application/use-cases/ObtenerResumen';
import { ExportarProductos } from '../application/use-cases/ExportarProductos';

// Adaptadores (singleton en memoria)
const repositorio = new ProductoRepositorioMemoria();
const validador = new ValidadorMovimiento();
const exportadorJSON = new ExportadorJSON();
const exportadorCSV = new ExportadorCSV();

// Casos de uso (se inyectan los puertos como dependencias)
export const crearProducto = new CrearProducto(repositorio);
export const listarProductos = new ListarProductos(repositorio);
export const buscarProducto = new BuscarProducto(repositorio);
export const actualizarProducto = new ActualizarProducto(repositorio);
export const eliminarProducto = new EliminarProducto(repositorio);
export const registrarMovimientoStock = new RegistrarMovimientoStock(repositorio, validador);
export const obtenerResumen = new ObtenerResumen(repositorio);
export const exportarProductos = new ExportarProductos(repositorio, exportadorJSON, exportadorCSV);

// Exponer repositorio para poder reiniciarlo en tests
export { repositorio as productoRepositorio };
