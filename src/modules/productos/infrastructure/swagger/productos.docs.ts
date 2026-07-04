/**
 * @openapi
 * /productos:
 *   get:
 *     tags: [Productos]
 *     summary: Listar todos los productos
 *     responses:
 *       200:
 *         description: Lista de productos
 *   post:
 *     tags: [Productos]
 *     summary: Crear un nuevo producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, marca, categoria, precio]
 *             properties:
 *               nombre: { type: string, example: "Refrigerador No Frost" }
 *               marca: { type: string, example: "Samsung" }
 *               categoria: { type: string, enum: [LINEA_BLANCA, CLIMATIZACION, COCINA, PEQUENOS_ELECTRODOMESTICOS, ENTRETENIMIENTO, CUIDADO_PERSONAL] }
 *               precio: { type: number, example: 2500 }
 *               stockInicial: { type: number, example: 10 }
 *               stockMinimo: { type: number, example: 5 }
 *               descripcion: { type: string }
 *     responses:
 *       201:
 *         description: Producto creado
 *       400:
 *         description: Datos inválidos
 *
 * /productos/buscar:
 *   get:
 *     tags: [Productos]
 *     summary: Buscar productos por nombre o marca
 *     parameters:
 *       - in: query
 *         name: q
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Resultados encontrados
 *
 * /productos/resumen:
 *   get:
 *     tags: [Inventario]
 *     summary: Resumen general del inventario
 *     responses:
 *       200:
 *         description: Totales del inventario
 *
 * /productos/bajo-stock:
 *   get:
 *     tags: [Inventario]
 *     summary: Productos por debajo del stock mínimo
 *     responses:
 *       200:
 *         description: Lista de productos con bajo stock
 *
 * /productos/exportar:
 *   get:
 *     tags: [Inventario]
 *     summary: Exportar catálogo (json o csv)
 *     parameters:
 *       - in: query
 *         name: formato
 *         schema: { type: string, enum: [json, csv] }
 *     responses:
 *       200:
 *         description: Datos exportados
 *
 * /productos/categoria/{categoria}:
 *   get:
 *     tags: [Productos]
 *     summary: Filtrar productos por categoría
 *     parameters:
 *       - in: path
 *         name: categoria
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Productos de la categoría
 *
 * /productos/{id}:
 *   get:
 *     tags: [Productos]
 *     summary: Obtener un producto por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 *   patch:
 *     tags: [Productos]
 *     summary: Actualizar datos de un producto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Producto actualizado
 *   delete:
 *     tags: [Productos]
 *     summary: Eliminar un producto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Producto eliminado
 *
 * /productos/{id}/movimientos:
 *   post:
 *     tags: [Movimientos]
 *     summary: Registrar un movimiento de stock
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [tipo, cantidad, motivo]
 *             properties:
 *               tipo: { type: string, enum: [ENTRADA, SALIDA, AJUSTE] }
 *               cantidad: { type: number, example: 5 }
 *               motivo: { type: string, example: "Compra a proveedor" }
 *     responses:
 *       200:
 *         description: Movimiento registrado
 *       400:
 *         description: Datos inválidos o stock insuficiente
 */
export {};
