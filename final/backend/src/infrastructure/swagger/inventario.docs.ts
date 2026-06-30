/**
 * @openapi
 * /productos/{id}/movimientos:
 *   post:
 *     tags: [Movimientos]
 *     summary: Registrar un movimiento de stock (entrada, salida o ajuste)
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
 *             properties:
 *               tipo: { type: string, enum: [ENTRADA, SALIDA, AJUSTE] }
 *               cantidad: { type: number }
 *               motivo: { type: string }
 *     responses:
 *       200:
 *         description: Movimiento registrado, producto actualizado
 *       400:
 *         description: Movimiento inválido o stock insuficiente
 *
 * /inventario/resumen:
 *   get:
 *     tags: [Inventario]
 *     summary: Obtener resumen general del inventario
 *     responses:
 *       200:
 *         description: Resumen del inventario
 *
 * /inventario/bajo-stock:
 *   get:
 *     tags: [Inventario]
 *     summary: Listar productos con stock por debajo del mínimo
 *     responses:
 *       200:
 *         description: Productos con bajo stock
 *
 * /inventario/exportar:
 *   get:
 *     tags: [Inventario]
 *     summary: Exportar el catálogo de productos
 *     parameters:
 *       - in: query
 *         name: formato
 *         schema: { type: string, enum: [json, csv] }
 *     responses:
 *       200:
 *         description: Datos exportados
 *
 * /inventario/validar:
 *   get:
 *     tags: [Inventario]
 *     summary: Validar la consistencia del inventario usando un worker thread
 *     responses:
 *       200:
 *         description: Resultado de la validación
 *
 * /inventario/historial:
 *   get:
 *     tags: [Inventario]
 *     summary: Obtener el historial de cambios del inventario
 *     responses:
 *       200:
 *         description: Historial de cambios
 */
export {};
