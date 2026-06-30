<script setup>
import { reactive } from 'vue';

const props = defineProps({
  producto: { type: Object, required: true }
});

const emit = defineEmits(['cerrar', 'confirmar']);

const form = reactive({
  tipo: 'ENTRADA',
  cantidad: '',
  motivo: ''
});

const errores = reactive({});

const TIPOS = [
  { valor: 'ENTRADA', etiqueta: 'Entrada (compra / reposición)' },
  { valor: 'SALIDA', etiqueta: 'Salida (venta)' },
  { valor: 'AJUSTE', etiqueta: 'Ajuste (conteo físico)' }
];

function validar() {
  Object.keys(errores).forEach(k => delete errores[k]);
  if (!form.cantidad || Number(form.cantidad) <= 0) errores.cantidad = 'La cantidad debe ser mayor a 0.';
  if (!form.motivo.trim()) errores.motivo = 'Indicá un motivo para este movimiento.';
  return Object.keys(errores).length === 0;
}

function enviar() {
  if (!validar()) return;
  emit('confirmar', {
    tipo: form.tipo,
    cantidad: Number(form.cantidad),
    motivo: form.motivo.trim()
  });
}
</script>

<template>
  <div class="overlay" @click.self="$emit('cerrar')">
    <div class="modal">
      <header class="modal__header">
        <div>
          <h2>Movimiento de stock</h2>
          <p class="subtitulo">{{ producto.nombre }} — stock actual: {{ producto.stock }} u.</p>
        </div>
        <button class="cerrar" @click="$emit('cerrar')">✕</button>
      </header>

      <form class="form" @submit.prevent="enviar">
        <div class="campo">
          <label>Tipo de movimiento</label>
          <div class="tipo-opciones">
            <button
              v-for="t in TIPOS"
              :key="t.valor"
              type="button"
              class="tipo-btn"
              :class="{ 'tipo-btn--activo': form.tipo === t.valor }"
              @click="form.tipo = t.valor"
            >
              {{ t.etiqueta }}
            </button>
          </div>
        </div>

        <div class="campo">
          <label>{{ form.tipo === 'AJUSTE' ? 'Nuevo stock total' : 'Cantidad' }}</label>
          <input v-model="form.cantidad" type="number" min="1" placeholder="0" />
          <span v-if="errores.cantidad" class="error">{{ errores.cantidad }}</span>
        </div>

        <div class="campo">
          <label>Motivo</label>
          <input v-model="form.motivo" type="text" placeholder="Ej. Compra a proveedor, venta en tienda…" />
          <span v-if="errores.motivo" class="error">{{ errores.motivo }}</span>
        </div>

        <footer class="modal__footer">
          <button type="button" class="btn btn--ghost" @click="$emit('cerrar')">Cancelar</button>
          <button type="submit" class="btn btn--volt">Registrar movimiento</button>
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
  max-width: 460px;
}

.modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--line);
}

.modal__header h2 {
  margin: 0 0 4px;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 800;
}

.subtitulo {
  margin: 0;
  font-size: 13px;
  color: var(--paper-dim);
  font-family: var(--font-mono);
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

input {
  background: var(--carbon);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 10px 12px;
  color: var(--paper);
  font-size: 14px;
}

input:focus {
  outline: 2px solid var(--volt);
  outline-offset: 1px;
}

.tipo-opciones {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tipo-btn {
  background: var(--carbon);
  border: 1px solid var(--line);
  color: var(--paper-dim);
  padding: 10px 14px;
  border-radius: 6px;
  text-align: left;
  font-size: 13px;
  transition: all 0.15s ease;
}

.tipo-btn:hover {
  border-color: var(--paper-dim);
  color: var(--paper);
}

.tipo-btn--activo {
  border-color: var(--volt);
  color: var(--volt);
  background: var(--volt-dim);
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
</style>
