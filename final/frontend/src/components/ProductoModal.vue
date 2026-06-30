<script setup>
import { reactive, computed } from 'vue';

const props = defineProps({
  producto: { type: Object, default: null }
});

const emit = defineEmits(['cerrar', 'guardar']);

const esEdicion = computed(() => !!props.producto);

const form = reactive({
  nombre: props.producto?.nombre ?? '',
  marca: props.producto?.marca ?? '',
  categoria: props.producto?.categoria ?? 'LINEA_BLANCA',
  precio: props.producto?.precio ?? '',
  stockInicial: props.producto ? undefined : 0,
  stockMinimo: props.producto?.stockMinimo ?? 5,
  descripcion: props.producto?.descripcion ?? ''
});

const errores = reactive({});

const CATEGORIAS = [
  { valor: 'LINEA_BLANCA', etiqueta: 'Línea blanca' },
  { valor: 'CLIMATIZACION', etiqueta: 'Climatización' },
  { valor: 'COCINA', etiqueta: 'Cocina' },
  { valor: 'PEQUENOS_ELECTRODOMESTICOS', etiqueta: 'Pequeños electrodomésticos' },
  { valor: 'ENTRETENIMIENTO', etiqueta: 'Entretenimiento' },
  { valor: 'CUIDADO_PERSONAL', etiqueta: 'Cuidado personal' }
];

function validar() {
  Object.keys(errores).forEach(k => delete errores[k]);
  if (!form.nombre.trim()) errores.nombre = 'Escribí el nombre del producto.';
  if (!form.marca.trim()) errores.marca = 'Escribí la marca.';
  if (!form.precio || Number(form.precio) <= 0) errores.precio = 'El precio debe ser mayor a 0.';
  if (!esEdicion.value && form.stockInicial !== undefined && Number(form.stockInicial) < 0) {
    errores.stockInicial = 'El stock inicial no puede ser negativo.';
  }
  if (form.stockMinimo !== undefined && Number(form.stockMinimo) < 0) {
    errores.stockMinimo = 'El stock mínimo no puede ser negativo.';
  }
  return Object.keys(errores).length === 0;
}

function enviar() {
  if (!validar()) return;
  const datos = {
    nombre: form.nombre.trim(),
    marca: form.marca.trim(),
    categoria: form.categoria,
    precio: Number(form.precio),
    stockMinimo: Number(form.stockMinimo),
    descripcion: form.descripcion.trim()
  };
  if (!esEdicion.value) {
    datos.stockInicial = Number(form.stockInicial) || 0;
  }
  emit('guardar', datos);
}
</script>

<template>
  <div class="overlay" @click.self="$emit('cerrar')">
    <div class="modal">
      <header class="modal__header">
        <h2>{{ esEdicion ? 'Editar producto' : 'Nuevo producto' }}</h2>
        <button class="cerrar" @click="$emit('cerrar')">✕</button>
      </header>

      <form class="form" @submit.prevent="enviar">
        <div class="campo">
          <label>Nombre</label>
          <input v-model="form.nombre" type="text" placeholder="Ej. Refrigerador No Frost 350L" />
          <span v-if="errores.nombre" class="error">{{ errores.nombre }}</span>
        </div>

        <div class="fila">
          <div class="campo">
            <label>Marca</label>
            <input v-model="form.marca" type="text" placeholder="Ej. Samsung" />
            <span v-if="errores.marca" class="error">{{ errores.marca }}</span>
          </div>

          <div class="campo">
            <label>Categoría</label>
            <select v-model="form.categoria">
              <option v-for="c in CATEGORIAS" :key="c.valor" :value="c.valor">{{ c.etiqueta }}</option>
            </select>
          </div>
        </div>

        <div class="fila">
          <div class="campo">
            <label>Precio (Bs)</label>
            <input v-model="form.precio" type="number" step="0.01" min="0" placeholder="0.00" />
            <span v-if="errores.precio" class="error">{{ errores.precio }}</span>
          </div>

          <div class="campo" v-if="!esEdicion">
            <label>Stock inicial</label>
            <input v-model="form.stockInicial" type="number" min="0" placeholder="0" />
            <span v-if="errores.stockInicial" class="error">{{ errores.stockInicial }}</span>
          </div>

          <div class="campo">
            <label>Stock mínimo</label>
            <input v-model="form.stockMinimo" type="number" min="0" placeholder="5" />
            <span v-if="errores.stockMinimo" class="error">{{ errores.stockMinimo }}</span>
          </div>
        </div>

        <div class="campo">
          <label>Descripción (opcional)</label>
          <textarea v-model="form.descripcion" rows="3" placeholder="Detalles técnicos, garantía, etc."></textarea>
        </div>

        <footer class="modal__footer">
          <button type="button" class="btn btn--ghost" @click="$emit('cerrar')">Cancelar</button>
          <button type="submit" class="btn btn--volt">{{ esEdicion ? 'Guardar cambios' : 'Crear producto' }}</button>
        </footer>
      </form>
    </div>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 10, 12, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 20px;
}

.modal {
  background: var(--steel);
  border: 1px solid var(--line);
  border-radius: 10px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--line);
}

.modal__header h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
}

.cerrar {
  background: transparent;
  border: none;
  color: var(--paper-dim);
  font-size: 16px;
}

.cerrar:hover {
  color: var(--paper);
}

.form {
  padding: 20px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fila {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.campo {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

label {
  font-size: 12px;
  font-family: var(--font-mono);
  color: var(--paper-dim);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

input,
select,
textarea {
  background: var(--carbon);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 10px 12px;
  color: var(--paper);
  font-size: 14px;
  resize: vertical;
}

input:focus,
select:focus,
textarea:focus {
  outline: 2px solid var(--volt);
  outline-offset: 1px;
}

.error {
  font-size: 12px;
  color: var(--danger);
}

.modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

.btn {
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  font-weight: 600;
  font-size: 14px;
}

.btn--volt {
  background: var(--volt);
  color: var(--carbon);
}

.btn--ghost {
  background: transparent;
  border: 1px solid var(--line);
  color: var(--paper-dim);
}

.btn--ghost:hover {
  color: var(--paper);
}

@media (max-width: 480px) {
  .fila {
    grid-template-columns: 1fr;
  }
}
</style>
