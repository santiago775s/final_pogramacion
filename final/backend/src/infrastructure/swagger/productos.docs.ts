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
 *             properties:
 *               nombre: { type: string }
 *               marca: { type: string }
 *               categoria: { type: string }
 *               precio: { type: number }
 *               stockInicial: { type: number }
 *               stockMinimo: { type: number }
 *               descripcion: { type: string }
 *     responses:
 *       201:
 *         description: Producto creado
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
 *         description: Productos encontrados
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
 */
export {};
