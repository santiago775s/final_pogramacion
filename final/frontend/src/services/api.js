import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

export default {
  // Productos
  listarProductos() {
    return api.get('/productos').then(r => r.data.data);
  },
  buscarProductos(termino) {
    return api.get('/productos/buscar', { params: { q: termino } }).then(r => r.data.data);
  },
  filtrarPorCategoria(categoria) {
    return api.get(`/productos/categoria/${categoria}`).then(r => r.data.data);
  },
  obtenerProducto(id) {
    return api.get(`/productos/${id}`).then(r => r.data.data);
  },
  crearProducto(datos) {
    return api.post('/productos', datos).then(r => r.data.data);
  },
  actualizarProducto(id, datos) {
    return api.patch(`/productos/${id}`, datos).then(r => r.data.data);
  },
  eliminarProducto(id) {
    return api.delete(`/productos/${id}`).then(r => r.data.data);
  },

  // Movimientos / Inventario
  registrarMovimiento(id, datos) {
    return api.post(`/productos/${id}/movimientos`, datos).then(r => r.data.data);
  },
  obtenerResumen() {
    return api.get('/inventario/resumen').then(r => r.data.data);
  },
  obtenerBajoStock() {
    return api.get('/inventario/bajo-stock').then(r => r.data.data);
  },
  obtenerHistorial() {
    return api.get('/inventario/historial').then(r => r.data.data);
  },
  exportar(formato) {
    return api.get('/inventario/exportar', { params: { formato } }).then(r => r.data);
  },
  validarInventario() {
    return api.get('/inventario/validar').then(r => r.data.data);
  }
};
