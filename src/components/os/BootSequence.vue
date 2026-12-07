<template>
  <Transition name="boot-fade">
    <section v-if="visible" class="boot-screen" aria-label="ANDREW.OS boot sequence">
      <div class="boot-topline">
        <span>PERSONAL CREATIVE ENVIRONMENT</span>
        <button class="boot-skip" type="button" @click="$emit('complete')">
          SKIP INTRO <ArrowRight :size="14" />
        </button>
      </div>

      <div class="boot-center">
        <div class="boot-glyph" aria-hidden="true"><span>A</span><i /></div>
        <p class="boot-kicker">CREATIVE OPERATING SYSTEM <span>V.01</span></p>
        <h1>ANDREW<span>.</span>OS</h1>
        <div class="boot-log" aria-live="polite">
          <p v-for="(line, index) in lines" :key="line" :class="{ active: index === activeLine }">
            <span class="boot-check">{{ index < activeLine ? '✓' : '>' }}</span>{{ line }}
          </p>
        </div>
        <div class="boot-progress" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
          <span :style="{ width: `${progress}%` }" />
        </div>
        <div class="boot-foot"><span>INITIALIZING INTERFACE</span><span>{{ String(progress).padStart(2, '0') }}%</span></div>
      </div>

      <div class="boot-bottomline"><span>IKPA, ANDREW</span><span>LAGOS, NIGERIA</span><span>CREATIVITY ONLINE</span></div>
    </section>
  </Transition>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import { onMounted, onUnmounted, ref } from 'vue'

const emit = defineEmits(['complete'])
const visible = ref(true)
const progress = ref(0)
const activeLine = ref(0)
const lines = ['MOUNTING CREATIVE MODULES...', 'CONNECTING INTERFACE SYSTEMS...', 'WELCOME, VISITOR.']
let timer
let finishTimer

onMounted(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const increment = () => {
    progress.value = Math.min(100, progress.value + 5)
    activeLine.value = Math.min(lines.length - 1, Math.floor(progress.value / 35))
    if (progress.value >= 100) emit('complete')
  }
  timer = window.setInterval(increment, reducedMotion ? 25 : 55)
  finishTimer = window.setTimeout(() => emit('complete'), reducedMotion ? 400 : 1400)
})

onUnmounted(() => {
  window.clearInterval(timer)
  window.clearTimeout(finishTimer)
})
</script>

<style scoped>
.boot-screen {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  grid-template-rows: auto 1fr auto;
  padding: clamp(20px, 4vw, 54px);
  color: #f1f1eb;
  background: #0b0d0b;
  font-family: 'DM Mono', monospace;
}
.boot-topline, .boot-bottomline { display: flex; justify-content: space-between; gap: 16px; color: #92978e; font-size: 10px; letter-spacing: .13em; }
.boot-skip { display: inline-flex; align-items: center; gap: 8px; padding: 8px 0; color: #c6f04a; background: none; border: 0; font: inherit; letter-spacing: .1em; cursor: pointer; }
.boot-center { width: min(390px, 100%); align-self: center; justify-self: center; }
.boot-glyph { width: 38px; height: 38px; display: grid; place-items: center; position: relative; margin-bottom: 36px; border: 1px solid #454a3d; color: #c6f04a; font-family: 'Space Grotesk', sans-serif; font-size: 20px; font-weight: 700; }
.boot-glyph i { position: absolute; right: -4px; bottom: -4px; width: 9px; height: 9px; background: #c6f04a; }
.boot-kicker { color: #92978e; font-size: 9px; letter-spacing: .17em; }
.boot-kicker span { margin-left: 12px; color: #c6f04a; }
h1 { margin: 8px 0 42px; font-family: 'Space Grotesk', sans-serif; font-size: clamp(47px, 9vw, 76px); line-height: .96; letter-spacing: -.08em; }
h1 span { color: #c6f04a; }
.boot-log { min-height: 77px; }
.boot-log p { margin: 8px 0; color: #5a5f56; font-size: 10px; letter-spacing: .08em; }
.boot-log p.active { color: #d3d5ca; }
.boot-check { display: inline-block; width: 24px; color: #c6f04a; }
.boot-progress { height: 2px; margin-top: 21px; overflow: hidden; background: #292d26; }
.boot-progress span { display: block; height: 100%; background: #c6f04a; transition: width .16s linear; }
.boot-foot { display: flex; justify-content: space-between; margin-top: 10px; color: #92978e; font-size: 9px; letter-spacing: .1em; }
.boot-foot span:last-child { color: #c6f04a; }
.boot-fade-leave-active { transition: opacity .4s ease, transform .4s ease; }
.boot-fade-leave-to { opacity: 0; transform: scale(1.02); }
@media (max-width: 480px) { .boot-bottomline { font-size: 8px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; } }
</style>
