<script setup lang="ts">
defineProps<{
  src: string
  title?: string
  caption?: string
  poster?: string
  tags?: string[]
  loop?: boolean
  muted?: boolean
}>()
</script>

<template>
  <figure class="video-card">
    <div v-if="title || (tags && tags.length)" class="video-card__header">
      <span v-if="title" class="video-card__title">{{ title }}</span>
      <div v-if="tags && tags.length" class="video-card__tags">
        <span v-for="tag in tags" :key="tag" class="video-card__tag">{{ tag }}</span>
      </div>
    </div>

    <div class="video-card__player">
      <video
        :src="src"
        :poster="poster"
        :loop="loop"
        :muted="muted"
        controls
        playsinline
        preload="metadata"
      />
    </div>

    <figcaption v-if="caption" class="video-card__caption">
      {{ caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.video-card {
  margin: 1.5rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  box-shadow: 0 4px 20px -8px rgba(0, 0, 0, 0.08);
}

.video-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.video-card__title {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}

.video-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.video-card__tag {
  font-size: 0.75rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 500;
}

.video-card__player {
  background: #0b0d12;
  line-height: 0;
}

.video-card__player video {
  width: 100%;
  max-height: 540px;
  border-radius: 0;
  display: block;
}

.video-card__caption {
  padding: 0.7rem 1rem;
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  border-top: 1px solid var(--vp-c-divider);
}
</style>
