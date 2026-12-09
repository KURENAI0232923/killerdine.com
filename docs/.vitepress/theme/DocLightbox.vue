<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const open = ref(false)
const source = ref('')
const description = ref('')
const closeButton = ref<HTMLButtonElement>()
let previousOverflow = ''
let previousFocus: HTMLElement | null = null

const samplePages = new Set(['/commands', '/crate', '/creations/newvesper'])

function pagePath(path: string) {
  const clean = path.replace(/\.html$/, '').replace(/\/$/, '')
  return clean || '/'
}

function close() {
  open.value = false
}

function handleImageClick(event: MouseEvent) {
  if (!samplePages.has(pagePath(route.path))) return

  const image = (event.target as HTMLElement).closest('img') as HTMLImageElement | null
  if (!image || !image.closest('.vp-doc') || image.closest('.page-banner')) return
  if (image.naturalWidth < 160 || image.naturalHeight < 160) return

  event.preventDefault()
  previousFocus = image
  source.value = image.currentSrc || image.src
  description.value = image.alt === 'descript' ? '' : image.alt
  open.value = true
}

function handleKeydown(event: KeyboardEvent) {
  if (!open.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
  } else if (event.key === 'Tab') {
    event.preventDefault()
    closeButton.value?.focus()
  }
}

watch(open, async (visible) => {
  if (visible) {
    previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    await nextTick()
    closeButton.value?.focus()
  } else {
    document.documentElement.style.overflow = previousOverflow
    previousFocus?.focus({ preventScroll: true })
  }
})

watch(() => route.path, close)

onMounted(() => {
  document.addEventListener('click', handleImageClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleImageClick)
  document.removeEventListener('keydown', handleKeydown)
  document.documentElement.style.overflow = previousOverflow
})
</script>

<template>
  <Teleport to="body">
    <Transition name="doc-lightbox">
      <div
        v-if="open"
        class="doc-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="查看原图"
        @click.self="close"
      >
        <button ref="closeButton" class="doc-lightbox-close" type="button" aria-label="关闭原图" @click="close">×</button>
        <figure>
          <img :src="source" :alt="description" />
          <figcaption v-if="description">{{ description }}</figcaption>
        </figure>
      </div>
    </Transition>
  </Teleport>
</template>
