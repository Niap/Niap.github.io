# Experiment Log Template

> Copy this file as a clean starting point for a new video generation experiment.

## 1. Goal

Briefly describe the visual style, pacing, or technical hypothesis being tested.

## 2. Core Settings

| Item | Details |
| --- | --- |
| Model / Tools | e.g., Higgsfield / Kling / Veo / FFmpeg |
| Resolution & FPS | 1920 × 1080 · 30fps |
| Duration | 10s |
| Audio | Synthesized SFX / Music source |

## 3. Prompt

::: details Click to expand prompt
```text
Record the exact prompt, camera instructions, and constraints here.
```
:::

## 4. Video Component Usage

### Single Video Card (`VideoCard`)

```vue
<VideoCard
  src="/videos/demo.mp4"
  title="v1.0 Render"
  :tags="['1080p', '30fps', 'v1']"
  caption="First full pass combining edits and sound."
/>
```

### Side-by-Side Comparison (`VideoCompare`)

```vue
<VideoCompare
  :left="{ src: '/videos/v1.mp4', label: 'v1 · Initial Pass', note: 'Cuts felt too abrupt' }"
  :right="{ src: '/videos/v2.mp4', label: 'v2 · Refined Pacing', note: 'Added glitch transition & audio' }"
/>
```

## 5. Takeaways & Next Steps

- **What worked**: ...
- **What needs improvement**: ...
- **Next experiment**: ...
