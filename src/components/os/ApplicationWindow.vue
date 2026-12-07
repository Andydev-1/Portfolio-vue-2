<template>
  <section
    class="os-window"
    :class="{ 'is-maximized': maximized, 'is-mobile': mobile }"
    :style="windowStyle"
    role="dialog"
    :aria-label="`${title} application`"
    @pointerdown="$emit('focus')"
  >
    <header class="window-titlebar" @pointerdown="startDrag">
      <div class="window-brand">
        <span class="window-app-mark">{{ initials }}</span>
        <span class="window-title">{{ title }}</span>
        <span class="window-path">/ ANDREW.OS</span>
      </div>
      <div class="window-actions" @pointerdown.stop>
        <button type="button" aria-label="Minimize window" title="Minimize" @click="$emit('minimize')"><Minus :size="14" /></button>
        <button type="button" aria-label="Maximize window" title="Maximize" @click="$emit('maximize')"><Maximize2 :size="13" /></button>
        <button type="button" class="window-close" aria-label="Close window" title="Close" @click="$emit('close')"><X :size="15" /></button>
      </div>
    </header>
    <div class="window-body"><slot /></div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { Maximize2, Minus, X } from '@lucide/vue'

const props = defineProps({
  title: { type: String, required: true },
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  width: { type: Number, default: 740 },
  height: { type: Number, default: 590 },
  zIndex: { type: Number, default: 1 },
  maximized: { type: Boolean, default: false },
  mobile: { type: Boolean, default: false },
})
const emit = defineEmits(['focus', 'minimize', 'maximize', 'close', 'move'])
const initials = computed(() => props.title.slice(0, 2).toUpperCase())
const windowStyle = computed(() => ({
  left: `${props.x}px`,
  top: `${props.y}px`,
  width: `${props.width}px`,
  height: `${props.height}px`,
  zIndex: props.zIndex,
}))

const startDrag = (event) => {
  if (props.maximized || props.mobile || event.target.closest('button')) return
  event.preventDefault()
  const originX = event.clientX
  const originY = event.clientY
  const initialX = props.x
  const initialY = props.y
  const target = event.currentTarget
  target.setPointerCapture(event.pointerId)

  const move = (pointerEvent) => {
    emit('move', {
      x: Math.max(12, Math.min(window.innerWidth - 180, initialX + pointerEvent.clientX - originX)),
      y: Math.max(52, Math.min(window.innerHeight - 100, initialY + pointerEvent.clientY - originY)),
    })
  }
  const finish = () => {
    target.removeEventListener('pointermove', move)
    target.removeEventListener('pointerup', finish)
  }
  target.addEventListener('pointermove', move)
  target.addEventListener('pointerup', finish)
}
</script>

<style scoped>
.os-window { position: fixed; display: flex; flex-direction: column; min-width: 320px; min-height: 260px; overflow: hidden; color: var(--text); background: var(--panel); border: 1px solid var(--border-strong); border-radius: 12px; box-shadow: 0 28px 90px rgb(0 0 0 / 38%), 0 2px 8px rgb(0 0 0 / 12%); animation: window-open .22s cubic-bezier(.2,.8,.2,1) both; }
.os-window.is-maximized { inset: 62px 18px 98px !important; width: auto !important; height: auto !important; }
.window-titlebar { display: flex; flex: 0 0 44px; align-items: center; justify-content: space-between; padding: 0 12px 0 15px; background: var(--panel); border-bottom: 1px solid var(--border); cursor: grab; touch-action: none; }
.window-titlebar:active { cursor: grabbing; }
.window-brand { display: flex; align-items: center; min-width: 0; gap: 10px; }
.window-app-mark { display: grid; width: 21px; height: 21px; place-items: center; flex: 0 0 auto; color: var(--accent-ink); background: var(--accent); font-family: 'DM Mono', monospace; font-size: 8px; font-weight: 700; }
.window-title { overflow: hidden; color: var(--text); font-size: 12px; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }
.window-path { color: var(--muted); font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: .07em; }
.window-actions { display: flex; gap: 4px; margin-left: 15px; }
.window-actions button { display: grid; width: 27px; height: 27px; place-items: center; padding: 0; color: var(--muted); background: transparent; border: 0; border-radius: 6px; cursor: pointer; }
.window-actions button:hover { color: var(--text); background: var(--hover); }
.window-actions .window-close:hover { color: #fff; background: #e85a4f; }
.window-body { min-height: 0; flex: 1; overflow: auto; overscroll-behavior: contain; }
@keyframes window-open { from { opacity: 0; transform: translateY(10px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
@media (max-width: 720px) { .os-window, .os-window.is-maximized { inset: 0 0 68px !important; width: 100% !important; height: auto !important; min-width: 0; min-height: 0; border-radius: 0; border-width: 0; animation: mobile-window-open .2s ease both; } .window-titlebar { flex-basis: 51px; padding-inline: 16px; } .window-path { display: none; } .window-actions { gap: 6px; } .window-actions button { width: 34px; height: 34px; } }
@keyframes mobile-window-open { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) { .os-window { animation: none; } }
</style>
