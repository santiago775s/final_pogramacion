# 🛒 MetaBet Store — Sistema de Gestión de Inventario

Proyecto final de Programación. API REST + frontend para gestionar el inventario de electrodomésticos de **MetaBet**, construido con arquitectura **DDD (Domain-Driven Design)**: dominio, casos de uso, infraestructura y servicios separados en capas.

---

## 📦 Estructura del repositorio

```
metabet/
├── backend/     → API REST (Node.js + TypeScript + Express)
└── frontend/    → Dashboard de inventario (Vue 3 + Vite)
```

---

## 🚀 Backend

### Requisitos
- Node.js v18+

### Instalación y ejecución
```bash
cd backend
npm install
npm run dev        # http://localhost:3000
```

### Tests (Jest + Supertest)
```bash
npm test            # corre los 100 tests con coverage
```

### Documentación interactiva (Swagger)
Una vez levantado el servidor: **http://localhost:3000/api-docs**

### Arquitectura

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Dominio | `src/domain/entities` | `Producto`, `MovimientoStock` — reglas de negocio puras |
| Casos de uso | `src/applications/productos` | `CrearProducto`, `RegistrarMovimientoStock`, etc. |
| Infraestructura | `src/infrastructure` | Controllers, rutas Express, Swagger, middlewares |
| Servicios | `src/services` | `InventarioTienda` (agregado raíz), validadores, worker |
| Excepciones | `src/exceptions` | `StockInsuficienteException`, `ProductoInvalidoException`, `MovimientoInvalidoException` |
| Genéricos | `src/generics` | `PilaHistorial<T>` — historial de cambios con límite FIFO |

### Endpoints principales

```
GET    /api/productos                     Listar productos
POST   /api/productos                     Crear producto
GET    /api/productos/buscar?q=           Buscar por nombre/marca
GET    /api/productos/categoria/:cat      Filtrar por categoría
GET    /api/productos/:id                 Obtener producto
PATCH  /api/productos/:id                 Actualizar producto
DELETE /api/productos/:id                 Eliminar producto

POST   /api/productos/:id/movimientos     Registrar ENTRADA / SALIDA / AJUSTE de stock

GET    /api/inventario/resumen            Totales generales del inventario
GET    /api/inventario/bajo-stock         Productos por debajo del stock mínimo
GET    /api/inventario/exportar?formato=  Exportar catálogo (json | csv)
GET    /api/inventario/historial          Historial de cambios
GET    /api/inventario/validar            Valida consistencia de stock (worker thread)
GET    /api/inventario/resumen-categorias Resumen agrupado por categoría (worker thread)
```

### Categorías de producto válidas
`LINEA_BLANCA`, `CLIMATIZACION`, `COCINA`, `PEQUENOS_ELECTRODOMESTICOS`, `ENTRETENIMIENTO`, `CUIDADO_PERSONAL`

---

## 💻 Frontend

### Instalación y ejecución
```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

> El frontend espera que el backend esté corriendo en `http://localhost:3000`.

### Funcionalidad
- Panel de resumen: productos activos, unidades en bodega, valor total del inventario, productos con bajo stock.
- Tabla de productos con filtro por categoría y buscador por nombre/marca.
- Alta, edición y eliminación de productos.
- Registro de movimientos de stock (entrada, salida, ajuste) con validación de stock insuficiente.
- Notificaciones tipo toast para confirmar acciones o mostrar errores.

---

## 🧠 Conceptos de programación aplicados

- **DDD**: separación dominio / aplicación / infraestructura.
- **Patrón Singleton**: `InventarioSingleton` mantiene una única instancia del inventario en memoria.
- **Inyección de dependencias**: `InventarioTienda` recibe su validador por constructor.
- **Excepciones personalizadas**: jerarquía de errores de negocio capturada por un middleware central.
- **Genéricos (Generics)**: `PilaHistorial<T>` reutilizable para cualquier tipo de evento.
- **Worker Threads**: validación de consistencia del inventario y resumen por categoría corren en un hilo separado, sin bloquear el event loop.
- **Tests unitarios y de integración**: Jest (lógica de dominio y casos de uso) + Supertest (endpoints reales).
