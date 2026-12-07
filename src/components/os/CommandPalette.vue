<template>
  <Transition name="palette">
    <div v-if="modelValue" class="palette-backdrop" @pointerdown.self="$emit('close')" @keydown.esc="$emit('close')">
      <section class="palette-panel" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="palette-input-wrap">
          <Search :size="18" />
          <input ref="searchInput" v-model="query" placeholder="Search apps, actions, and destinations..." autocomplete="off" @keydown="handleKeydown">
          <kbd>ESC</kbd>
        </div>
        <p class="palette-label">APPLICATIONS & ACTIONS</p>
        <div class="palette-results" role="listbox">
          <button
            v-for="(item, index) in filteredItems"
            :key="item.id"
            type="button"
            class="palette-result"
            :class="{ selected: index === selectedIndex }"
            role="option"
            :aria-selected="index === selectedIndex"
            @mouseenter="selectedIndex = index"
            @click="execute(item)"
          >
            <span class="palette-icon"><component :is="item.icon" :size="16" /></span>
            <span class="palette-result-copy"><strong>{{ item.label }}</strong><small>{{ item.description }}</small></span>
            <span class="palette-return"><CornerDownLeft :size="13" /></span>
          </button>
          <div v-if="!filteredItems.length" class="palette-empty">No matching application found.</div>
        </div>
        <footer class="palette-footer"><span><kbd>↑</kbd><kbd>↓</kbd> TO NAVIGATE</span><span><kbd>↵</kbd> TO OPEN</span><span><Command :size="12" /> K TO SEARCH</span></footer>
      </section>
    </div>
  </Transition>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { Command, CornerDownLeft, Search } from '@lucide/vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  items: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:modelValue', 'close', 'execute'])
const query = ref('')
const selectedIndex = ref(0)
const searchInput = ref(null)
const filteredItems = computed(() => {
  const value = query.value.trim().toLowerCase()
  if (!value) return props.items
  return props.items.filter((item) => `${item.label} ${item.description} ${item.keywords || ''}`.toLowerCase().includes(value))
})

watch(() => props.modelValue, async (isOpen) => {
  if (!isOpen) return
  query.value = ''
  selectedIndex.value = 0
  await nextTick()
  searchInput.value?.focus()
})
watch(filteredItems, () => { selectedIndex.value = 0 })

const execute = (item) => {
  emit('execute', item)
  emit('close')
}
const handleKeydown = (event) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    selectedIndex.value = (selectedIndex.value + 1) % Math.max(filteredItems.value.length, 1)
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    selectedIndex.value = (selectedIndex.value - 1 + filteredItems.value.length) % Math.max(filteredItems.value.length, 1)
  } else if (event.key === 'Enter' && filteredItems.value[selectedIndex.value]) {
    event.preventDefault()
    execute(filteredItems.value[selectedIndex.value])
  } else if (event.key === 'Escape') {
    emit('close')
  }
}
</script>

<style scoped>
.palette-backdrop { position: fixed; z-index: 10000; inset: 0; display: flex; justify-content: center; align-items: flex-start; padding: min(17vh, 150px) 18px 20px; background: rgb(3 5 3 / 68%); backdrop-filter: blur(8px); }
.palette-panel { width: min(570px, 100%); overflow: hidden; color: var(--text); background: var(--panel); border: 1px solid var(--border-strong); border-radius: 13px; box-shadow: 0 28px 100px rgb(0 0 0 / 45%); }
.palette-input-wrap { display: flex; align-items: center; gap: 13px; padding: 17px 19px; color: var(--muted); border-bottom: 1px solid var(--border); }
.palette-input-wrap input { width: 100%; color: var(--text); background: none; border: 0; outline: 0; font: 14px 'DM Sans', sans-serif; }
.palette-input-wrap input::placeholder { color: var(--muted); }
kbd { display: inline-grid; min-width: 19px; height: 19px; place-items: center; padding: 0 4px; color: var(--muted); background: var(--hover); border: 1px solid var(--border); border-radius: 4px; font: 9px 'DM Mono', monospace; }
.palette-label { margin: 0; padding: 14px 19px 8px; color: var(--muted); font: 9px 'DM Mono', monospace; letter-spacing: .15em; }
.palette-results { max-height: min(390px, 52vh); overflow: auto; padding: 4px 8px 9px; }
.palette-result { display: flex; align-items: center; width: 100%; gap: 12px; padding: 10px 11px; color: var(--text); text-align: left; background: none; border: 0; border-radius: 7px; cursor: pointer; }
.palette-result:hover, .palette-result.selected { background: var(--hover); }
.palette-icon { display: grid; width: 32px; height: 32px; place-items: center; color: var(--accent); background: color-mix(in srgb, var(--accent) 12%, transparent); border-radius: 7px; }
.palette-result-copy { display: grid; flex: 1; gap: 3px; }
.palette-result-copy strong { font-size: 12px; font-weight: 600; }
.palette-result-copy small { color: var(--muted); font-size: 10px; }
.palette-return { color: var(--muted); opacity: 0; }
.palette-result.selected .palette-return { opacity: 1; }
.palette-empty { padding: 24px 12px; color: var(--muted); text-align: center; font-size: 12px; }
.palette-footer { display: flex; flex-wrap: wrap; gap: 17px; padding: 11px 18px; color: var(--muted); border-top: 1px solid var(--border); font: 8px 'DM Mono', monospace; letter-spacing: .08em; }
.palette-footer span { display: inline-flex; align-items: center; gap: 4px; }
.palette-enter-active, .palette-leave-active { transition: opacity .16s ease; }
.palette-enter-from, .palette-leave-to { opacity: 0; }
@media (max-width: 540px) { .palette-backdrop { padding-top: 9vh; } .palette-footer { gap: 9px; } }
</style>
