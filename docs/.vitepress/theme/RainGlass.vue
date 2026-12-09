<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ dark: boolean }>()
const canvas = ref<HTMLCanvasElement | null>(null)

type Drop = {
  x: number
  y: number
  radius: number
  speed: number
  trail: number
  drift: number
  opacity: number
}

let context: CanvasRenderingContext2D | null = null
let observer: ResizeObserver | null = null
let motionQuery: MediaQueryList | null = null
let frameId = 0
let width = 0
let height = 0
let ratio = 1
let previousTime = 0
let elapsed = 0
let running = false
let drops: Drop[] = []

function createDrop(anyHeight = true): Drop {
  return {
    x: Math.random() * width,
    y: anyHeight ? Math.random() * height : -20 - Math.random() * 90,
    radius: 0.8 + Math.random() * 1.5,
    speed: 4 + Math.random() * 10,
    trail: 10 + Math.random() * 30,
    drift: (Math.random() - 0.5) * 1.2,
    opacity: 0.2 + Math.random() * 0.42,
  }
}

function seedDrops() {
  const count = width < 640 ? 22 : 44
  drops = Array.from({ length: count }, () => createDrop(true))
}

function resize() {
  const element = canvas.value
  const parent = element?.parentElement
  if (!element || !parent) return

  const bounds = parent.getBoundingClientRect()
  width = Math.max(1, bounds.width)
  height = Math.max(1, bounds.height)
  ratio = Math.min(window.devicePixelRatio || 1, 1.5)
  element.width = Math.round(width * ratio)
  element.height = Math.round(height * ratio)
  seedDrops()
  draw()
}

function drawWaves() {
  if (!context) return
  const ctx = context
  const top = height * 0.79

  for (let layer = 0; layer < 3; layer += 1) {
    const baseline = top + layer * 24
    const amplitude = 8 + layer * 4
    const phase = elapsed * (0.18 + layer * 0.045) + layer * 1.7
    const gradient = ctx.createLinearGradient(0, baseline - 20, 0, height)
    gradient.addColorStop(0, props.dark ? 'rgba(94, 137, 177, 0.018)' : 'rgba(235, 245, 252, 0.09)')
    gradient.addColorStop(1, props.dark ? 'rgba(21, 52, 79, 0.075)' : 'rgba(93, 132, 160, 0.055)')

    ctx.beginPath()
    ctx.moveTo(0, height)
    ctx.lineTo(0, baseline)
    for (let x = 0; x <= width + 16; x += 16) {
      const y = baseline
        + Math.sin(x * 0.009 + phase) * amplitude
        + Math.sin(x * 0.0035 - phase * 0.7) * amplitude * 0.55
      ctx.lineTo(x, y)
    }
    ctx.lineTo(width, height)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()
  }
}

function draw() {
  if (!context) return
  const ctx = context
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.clearRect(0, 0, width, height)
  drawWaves()

  for (const drop of drops) {
    const trail = ctx.createLinearGradient(drop.x, drop.y - drop.trail, drop.x, drop.y)
    const trailColor = props.dark ? '210, 226, 244' : '246, 251, 255'
    trail.addColorStop(0, `rgba(${trailColor}, 0)`)
    trail.addColorStop(1, `rgba(${trailColor}, ${drop.opacity * 0.42})`)
    ctx.beginPath()
    ctx.moveTo(drop.x - drop.drift * 2, drop.y - drop.trail)
    ctx.quadraticCurveTo(drop.x + 1.5, drop.y - drop.trail * 0.45, drop.x, drop.y)
    ctx.strokeStyle = trail
    ctx.lineWidth = Math.max(0.55, drop.radius * 0.55)
    ctx.stroke()

    const bead = ctx.createRadialGradient(
      drop.x - drop.radius * 0.35,
      drop.y - drop.radius * 0.45,
      0.1,
      drop.x,
      drop.y,
      drop.radius * 1.5,
    )
    bead.addColorStop(0, `rgba(${trailColor}, ${drop.opacity})`)
    bead.addColorStop(0.55, `rgba(${trailColor}, ${drop.opacity * 0.32})`)
    bead.addColorStop(1, `rgba(${trailColor}, 0)`)
    ctx.beginPath()
    ctx.ellipse(drop.x, drop.y, drop.radius, drop.radius * 1.35, 0, 0, Math.PI * 2)
    ctx.fillStyle = bead
    ctx.fill()
  }
}

function frame(time: number) {
  if (!running) return
  frameId = requestAnimationFrame(frame)
  if (time - previousTime < 1000 / 30) return

  const delta = Math.min(0.06, Math.max(0, (time - previousTime) / 1000))
  previousTime = time
  elapsed += delta

  for (const drop of drops) {
    drop.y += drop.speed * delta
    drop.x += drop.drift * delta
    if (drop.y - drop.trail > height + 12) Object.assign(drop, createDrop(false))
  }
  draw()
}

function stop() {
  running = false
  cancelAnimationFrame(frameId)
}

function start() {
  if (running || motionQuery?.matches || document.hidden) return
  running = true
  previousTime = performance.now()
  frameId = requestAnimationFrame(frame)
}

function handleVisibility() {
  if (document.hidden) stop()
  else start()
}

function handleMotionChange() {
  if (motionQuery?.matches) {
    stop()
    draw()
  } else {
    start()
  }
}

watch(() => props.dark, draw)

onMounted(() => {
  context = canvas.value?.getContext('2d') ?? null
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  resize()
  if (canvas.value?.parentElement) {
    observer = new ResizeObserver(resize)
    observer.observe(canvas.value.parentElement)
  }
  motionQuery.addEventListener('change', handleMotionChange)
  document.addEventListener('visibilitychange', handleVisibility)
  start()
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  motionQuery?.removeEventListener('change', handleMotionChange)
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>

<template>
  <canvas ref="canvas" class="rain-glass-canvas" aria-hidden="true" />
</template>
