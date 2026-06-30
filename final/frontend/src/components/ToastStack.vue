<script setup>
defineProps({
  toasts: { type: Array, default: () => [] }
});
</script>

<template>
  <div class="toast-stack">
    <transition-group name="toast">
      <div v-for="t in toasts" :key="t.id" class="toast" :class="`toast--${t.tipo}`">
        {{ t.mensaje }}
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 200;
  max-width: 320px;
}

.toast {
  background: var(--steel-light);
  border: 1px solid var(--line);
  border-left: 4px solid var(--ok);
  border-radius: 6px;
  padding: 12px 16px;
  font-size: 13px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}

.toast--danger {
  border-left-color: var(--danger);
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
