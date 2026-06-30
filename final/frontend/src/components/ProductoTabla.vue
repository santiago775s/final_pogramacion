<script setup>
defineProps({
  productos: { type: Array, default: () => [] },
  cargando: { type: Boolean, default: false }
});

defineEmits(['editar', 'eliminar', 'mover']);

const ETIQUETAS_CATEGORIA = {
  LINEA_BLANCA: 'Línea blanca',
  CLIMATIZACION: 'Climatización',
  COCINA: 'Cocina',
  PEQUENOS_ELECTRODOMESTICOS: 'Pequeños electro.',
  ENTRETENIMIENTO: 'Entretenimiento',
  CUIDADO_PERSONAL: 'Cuidado personal'
};

function formatoMoneda(valor) {
  return new Intl.NumberFormat('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(valor || 0);
}
</script>

<template>
  <div class="tabla-wrap">
    <table class="tabla">
      <thead>
        <tr>
          <th>Producto</th>
          <th>Categoría</th>
          <th class="num">Precio (Bs)</th>
          <th class="num">Stock</th>
          <th>Estado</th>
          <th class="acciones">Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="cargando">
          <td colspan="6" class="estado-vacio">Cargando inventario…</td>
        </tr>
        <tr v-else-if="productos.length === 0">
          <td colspan="6" class="estado-vacio">
            No hay productos que coincidan. Probá otro filtro o agregá uno nuevo.
          </td>
        </tr>
        <tr v-for="p in productos" :key="p.id" :class="{ fila__bajo: p.bajoStock }">
          <td>
            <div class="producto-cell">
              <span class="producto-cell__nombre">{{ p.nombre }}</span>
              <span class="producto-cell__marca">{{ p.marca }}</span>
            </div>
          </td>
          <td>
            <span class="badge-categoria">{{ ETIQUETAS_CATEGORIA[p.categoria] || p.categoria }}</span>
          </td>
          <td class="num mono">{{ formatoMoneda(p.precio) }}</td>
          <td class="num mono">
            {{ p.stock }}
            <span v-if="p.bajoStock" class="tag-bajo">bajo</span>
          </td>
          <td>
            <span class="badge-estado" :class="p.activo ? 'badge-estado--on' : 'badge-estado--off'">
              {{ p.activo ? 'Activo' : 'Inactivo' }}
            </span>
          </td>
          <td class="acciones">
            <button class="icon-btn" title="Registrar movimiento de stock" @click="$emit('mover', p)">↕</button>
            <button class="icon-btn" title="Editar producto" @click="$emit('editar', p)">✎</button>
            <button class="icon-btn icon-btn--danger" title="Eliminar producto" @click="$emit('eliminar', p)">✕</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.tabla-wrap {
  background: var(--steel);
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
  overflow-x: auto;
}

.tabla {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

thead th {
  text-align: left;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--paper-dim);
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  background: var(--steel-light);
}

th.num,
td.num {
  text-align: right;
}

tbody td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  vertical-align: middle;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:hover {
  background: rgba(255, 255, 255, 0.02);
}

.fila__bajo {
  box-shadow: inset 3px 0 0 var(--volt);
}

.producto-cell {
  display: flex;
  flex-direction: column;
}

.producto-cell__nombre {
  font-weight: 600;
}

.producto-cell__marca {
  font-size: 12px;
  color: var(--paper-dim);
}

.badge-categoria {
  font-size: 12px;
  color: var(--paper-dim);
  border: 1px solid var(--line);
  padding: 4px 10px;
  border-radius: 14px;
  white-space: nowrap;
}

.mono {
  font-family: var(--font-mono);
}

.tag-bajo {
  font-family: var(--font-body);
  font-size: 10px;
  color: var(--volt);
  border: 1px solid var(--volt);
  border-radius: 10px;
  padding: 1px 6px;
  margin-left: 6px;
  vertical-align: middle;
}

.badge-estado {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 14px;
  font-weight: 600;
}

.badge-estado--on {
  background: rgba(74, 222, 128, 0.12);
  color: var(--ok);
}

.badge-estado--off {
  background: rgba(248, 113, 113, 0.12);
  color: var(--danger);
}

.acciones {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
}

.icon-btn {
  background: transparent;
  border: 1px solid var(--line);
  color: var(--paper-dim);
  width: 30px;
  height: 30px;
  border-radius: 6px;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.icon-btn:hover {
  border-color: var(--paper);
  color: var(--paper);
}

.icon-btn--danger:hover {
  border-color: var(--danger);
  color: var(--danger);
}

.estado-vacio {
  text-align: center;
  padding: 40px 16px;
  color: var(--paper-dim);
  font-size: 14px;
}
</style>
