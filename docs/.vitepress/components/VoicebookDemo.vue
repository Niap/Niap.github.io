<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({ title: { type: String, required: true } })

let observer
const frameRef = ref(null)
function fitDemo(event) {
  const frame = event.currentTarget
  try {
    const doc = frame.contentDocument
    const app = doc?.querySelector('.app')
    if (!app) return

    // Keep the reader compact when embedded in the article's narrow column.
    const style = doc.createElement('style')
    style.textContent = 'body.theme-modern { display: flow-root; } @media (max-width: 740px) { body.theme-modern .screen { grid-template-rows: auto minmax(300px, 420px) auto auto auto auto; } }'
    doc.head.appendChild(style)

    const resize = () => { frame.style.height = `${Math.ceil(app.getBoundingClientRect().height + 96)}px` }
    observer?.disconnect()
    observer = new ResizeObserver(resize)
    observer.observe(app)
    resize()
  } catch {
    // The direct link remains available if a browser prevents frame access.
  }
}
onMounted(() => {
  if (frameRef.value) fitDemo({ currentTarget: frameRef.value })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <iframe ref="frameRef" class="voicebook-demo" src="/voicebook/" :title="title" loading="lazy" allow="fullscreen" allowfullscreen @load="fitDemo" />
</template>

<style scoped>
.voicebook-demo { display: block; width: 100%; height: 1450px; border: 1px solid var(--vp-c-divider); border-radius: 12px; }
</style>
