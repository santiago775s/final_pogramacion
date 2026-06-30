<script setup>
import { ref, onMounted, computed } from 'vue';
import api from './services/api';
import ResumenPanel from './components/ResumenPanel.vue';
import ProductoTabla from './components/ProductoTabla.vue';
import ProductoModal from './components/ProductoModal.vue';
import MovimientoModal from './components/MovimientoModal.vue';
import ToastStack from './components/ToastStack.vue';

const productos = ref([]);
const resumen = ref(null);
const cargando = ref(true);
const filtroTexto = ref('');
const filtroCategoria = ref('TODAS');

const modalProductoAbierto = ref(false);
const productoEnEdicion = ref(null);

const modalMovimientoAbierto = ref(false);
const productoParaMovimiento = ref(null);

const toasts = ref([]);
let toastId = 0;

function notificar(mensaje, tipo = 'ok') {
  const id = toastId++;
  toasts.value.push({ id, mensaje, tipo });
  setTimeout(() => {
    toasts.value = toasts.value.filter(t => t.id !== id);
  }, 3600);
}

const CATEGORIAS = [
  { valor: 'TODAS', etiqueta: 'Todas' },
  { valor: 'LINEA_BLANCA', etiqueta: 'Línea blanca' },
  { valor: 'CLIMATIZACION', etiqueta: 'Climatización' },
  { valor: 'COCINA', etiqueta: 'Cocina' },
  { valor: 'PEQUENOS_ELECTRODOMESTICOS', etiqueta: 'Pequeños electro.' },
  { valor: 'ENTRETENIMIENTO', etiqueta: 'Entretenimiento' },
  { valor: 'CUIDADO_PERSONAL', etiqueta: 'Cuidado personal' }
];

async function cargarTodo() {
  cargando.value = true;
  try {
    const [listaProductos, datosResumen] = await Promise.all([
      api.listarProductos(),
      api.obtenerResumen()
    ]);
    productos.value = listaProductos;
    resumen.value = datosResumen;
  } catch (err) {
    notificar('No se pudo conectar con el servidor de MetaBet. ¿Está corriendo en :3000?', 'danger');
  } finally {
    cargando.value = false;
  }
}

const productosFiltrados = computed(() => {
  let lista = productos.value;
  if (filtroCategoria.value !== 'TODAS') {
    lista = lista.filter(p => p.categoria === filtroCategoria.value);
  }
  if (filtroTexto.value.trim()) {
    const t = filtroTexto.value.toLowerCase();
    lista = lista.filter(p => p.nombre.toLowerCase().includes(t) || p.marca.toLowerCase().includes(t));
  }
  return lista;
});

function abrirCrear() {
  productoEnEdicion.value = null;
  modalProductoAbierto.value = true;
}

function abrirEditar(producto) {
  productoEnEdicion.value = producto;
  modalProductoAbierto.value = true;
}

async function guardarProducto(datos) {
  try {
    if (productoEnEdicion.value) {
      await api.actualizarProducto(productoEnEdicion.value.id, datos);
      notificar(`"${datos.nombre}" actualizado correctamente.`);
    } else {
      await api.crearProducto(datos);
      notificar(`"${datos.nombre}" agregado al inventario.`);
    }
    modalProductoAbierto.value = false;
    await cargarTodo();
  } catch (err) {
    notificar(err?.response?.data?.error || 'Ocurrió un error al guardar el producto.', 'danger');
  }
}

async function eliminarProducto(producto) {
  if (!confirm(`¿Eliminar "${producto.nombre}" del catálogo? Esta acción no se puede deshacer.`)) return;
  try {
    await api.eliminarProducto(producto.id);
    notificar(`"${producto.nombre}" fue eliminado.`);
    await cargarTodo();
  } catch (err) {
    notificar('No se pudo eliminar el producto.', 'danger');
  }
}

function abrirMovimiento(producto) {
  productoParaMovimiento.value = producto;
  modalMovimientoAbierto.value = true;
}

async function registrarMovimiento(datos) {
  try {
    const actualizado = await api.registrarMovimiento(productoParaMovimiento.value.id, datos);
    notificar(`Movimiento registrado: ${datos.tipo} de ${datos.cantidad} u. en "${actualizado.nombre}".`);
    modalMovimientoAbierto.value = false;
    await cargarTodo();
  } catch (err) {
    notificar(err?.response?.data?.error || 'No se pudo registrar el movimiento.', 'danger');
  }
}

onMounted(cargarTodo);
</script>

<template>
  <div class="layout">
    <header class="topbar">
      <div class="brand">
        <span class="brand__mark">MB</span>
        <div class="brand__text">
          <span class="brand__name">METABET</span>
          <span class="brand__sub">Control de inventario — Electrodomésticos</span>
        </div>
      </div>
      <button class="btn btn--volt" @click="abrirCrear">+ Nuevo producto</button>
    </header>

    <main class="content">
      <ResumenPanel :resumen="resumen" :cargando="cargando" />

      <section class="toolbar">
        <input
          v-model="filtroTexto"
          type="text"
          class="search"
          placeholder="Buscar por nombre o marca…"
        />
        <div class="chips">
          <button
            v-for="cat in CATEGORIAS"
            :key="cat.valor"
            class="chip"
            :class="{ 'chip--active': filtroCategoria === cat.valor }"
            @click="filtroCategoria = cat.valor"
          >
            {{ cat.etiqueta }}
          </button>
        </div>
      </section>

      <ProductoTabla
        :productos="productosFiltrados"
        :cargando="cargando"
        @editar="abrirEditar"
        @eliminar="eliminarProducto"
        @mover="abrirMovimiento"
      />
    </main>

    <ProductoModal
      v-if="modalProductoAbierto"
      :producto="productoEnEdicion"
      @cerrar="modalProductoAbierto = false"
      @guardar="guardarProducto"
    />

    <MovimientoModal
      v-if="modalMovimientoAbierto"
      :producto="productoParaMovimiento"
      @cerrar="modalMovimientoAbierto = false"
      @confirmar="registrarMovimiento"
    />

    <ToastStack :toasts="toasts" />
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px;
  background: var(--steel);
  border-bottom: 1px solid var(--line);
  position: sticky;
  top: 0;
  z-index: 10;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand__mark {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
  background: var(--volt);
  color: var(--carbon);
  padding: 6px 10px;
  border-radius: 4px;
  letter-spacing: 0.5px;
}

.brand__text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand__name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  letter-spacing: 1px;
}

.brand__sub {
  font-size: 12px;
  color: var(--paper-dim);
  font-family: var(--font-mono);
}

.btn {
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  font-weight: 600;
  font-size: 14px;
  transition: transform 0.12s ease, filter 0.12s ease;
}

.btn:hover {
  filter: brightness(1.08);
}

.btn:active {
  transform: scale(0.97);
}

.btn--volt {
  background: var(--volt);
  color: var(--carbon);
}

.content {
  flex: 1;
  padding: 28px 32px 60px;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 28px 0 18px;
  flex-wrap: wrap;
}

.search {
  background: var(--steel);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 10px 14px;
  color: var(--paper);
  font-size: 14px;
  min-width: 240px;
  flex: 1;
  max-width: 360px;
}

.search:focus {
  outline: 2px solid var(--volt);
  outline-offset: 1px;
}

.chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  background: transparent;
  border: 1px solid var(--line);
  color: var(--paper-dim);
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.chip:hover {
  border-color: var(--paper-dim);
  color: var(--paper);
}

.chip--active {
  background: var(--volt-dim);
  border-color: var(--volt);
  color: var(--volt);
}

@media (max-width: 720px) {
  .topbar {
    padding: 14px 18px;
  }
  .content {
    padding: 20px 16px 40px;
  }
}
</style>
