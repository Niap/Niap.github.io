<script setup lang="ts">
interface VideoItem {
  src: string
  label: string
  note?: string
  poster?: string
}

defineProps<{
  left: VideoItem
  right: VideoItem
}>()
</script>

<template>
  <div class="video-compare">
    <div v-for="(item, idx) in [left, right]" :key="idx" class="video-compare__item">
      <div class="video-compare__label">{{ item.label }}</div>
      <div class="video-compare__player">
        <video
          :src="item.src"
          :poster="item.poster"
          controls
          playsinline
          preload="metadata"
        />
      </div>
      <div v-if="item.note" class="video-compare__note">{{ item.note }}</div>
    </div>
  </div>
</template>

<style scoped>
.video-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

@media (max-width: 768px) {
  .video-compare {
    grid-template-columns: 1fr;
  }
}

.video-compare__item {
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}

.video-compare__label {
  padding: 0.6rem 0.9rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  border-bottom: 1px solid var(--vp-c-divider);
}

.video-compare__player {
  background: #0b0d12;
  line-height: 0;
}

.video-compare__player video {
  width: 100%;
  border-radius: 0;
  display: block;
}

.video-compare__note {
  padding: 0.6rem 0.9rem;
  font-size: 0.825rem;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--vp-c-divider);
}
</style>
