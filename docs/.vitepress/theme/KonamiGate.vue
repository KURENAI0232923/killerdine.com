<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const keyMap: Record<string, string> = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  Numpad8: 'UP',
  Numpad2: 'DOWN',
  Numpad4: 'LEFT',
  Numpad6: 'RIGHT',
  KeyB: 'B',
  KeyA: 'A',
}

const sequence: string[] = []
const leaving = ref(false)
let reducedMotion = false
let pending = false
let redirectTimer: ReturnType<typeof setTimeout> | undefined

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

async function submitSequence() {
  if (pending) return
  pending = true

  try {
    const response = await fetch('/api/hidden-unlock', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sequence }),
    })
    const result = await response.json() as { ok?: boolean; location?: string }

    if (response.ok && result.ok && result.location?.startsWith('/hidden/')) {
      leaving.value = true
      redirectTimer = setTimeout(() => {
        window.location.assign(result.location!)
      }, reducedMotion ? 0 : 240)
      return
    }
  } catch {
    // A hidden entrance fails silently.
  }

  sequence.length = 0
  pending = false
}

function onKeydown(event: KeyboardEvent) {
  if (pending || leaving.value || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
  if (isTyping(event.target)) return

  const key = keyMap[event.code]
  if (!key) return

  sequence.push(key)
  if (sequence.length === 12) void submitSequence()
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (redirectTimer) clearTimeout(redirectTimer)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="leaving" class="hidden-gate-transition" aria-hidden="true">
      <span />
    </div>
  </Teleport>
</template>

<style scoped>
.hidden-gate-transition {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  place-items: center;
  pointer-events: none;
  background: #000;
  animation: gate-arrive 240ms ease-out both;
}

.hidden-gate-transition span {
  width: min(180px, 36vw);
  height: 1px;
  background: #d9ac18;
  transform-origin: center;
  animation: gate-line 240ms ease-out both;
}

@keyframes gate-arrive {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes gate-line {
  from { opacity: 0; transform: scaleX(0.1); }
  to { opacity: 1; transform: scaleX(1); }
}

@media (prefers-reduced-motion: reduce) {
  .hidden-gate-transition,
  .hidden-gate-transition span {
    animation: none;
  }
}
</style>
