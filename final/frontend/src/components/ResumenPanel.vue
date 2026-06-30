<script setup>
defineProps({
  resumen: { type: Object, default: null },
  cargando: { type: Boolean, default: false }
});

function formatoMoneda(valor) {
  return new Intl.NumberFormat('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(valor || 0);
}
</script>

<template>
  <section class="panel">
    <div class="panel__item">
      <span class="panel__label">01 — Productos activos</span>
      <span class="panel__value">{{ cargando ? '—' : resumen?.totalProductos ?? 0 }}</span>
    </div>
    <div class="panel__item">
      <span class="panel__label">02 — Unidades en bodega</span>
      <span class="panel__value">{{ cargando ? '—' : resumen?.totalUnidades ?? 0 }}</span>
    </div>
    <div class="panel__item">
      <span class="panel__label">03 — Valor del inventario</span>
      <span class="panel__value">Bs {{ cargando ? '—' : formatoMoneda(resumen?.valorTotalInventario) }}</span>
    </div>
    <div class="panel__item panel__item--alert" :class="{ 'panel__item--danger': resumen?.productosBajoStock > 0 }">
      <span class="panel__label">04 — Bajo stock</span>
      <span class="panel__value">{{ cargando ? '—' : resumen?.productosBajoStock ?? 0 }}</span>
    </div>
  </section>
</template>

<style scoped>
.panel {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: var(--line);
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
}

.panel__item {
  background: var(--steel);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.panel__label {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.5px;
  color: var(--paper-dim);
  text-transform: uppercase;
}

.panel__value {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 28px;
}

.panel__item--danger .panel__value {
  color: var(--volt);
}

@media (max-width: 720px) {
  .panel {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
