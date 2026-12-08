import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import VideoCard from './components/VideoCard.vue'
import VideoCompare from './components/VideoCompare.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('VideoCard', VideoCard)
    app.component('VideoCompare', VideoCompare)
  }
} satisfies Theme
