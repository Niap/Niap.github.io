# 实验记录模板

> 可以复制本文件作为每次视频生成实验的标准起点。

## 1. 实验目标

简单说明本次视频想达到的视觉风格、叙事节奏或技术验证点。

## 2. 核心参数

| 项目 | 配置 |
| --- | --- |
| 模型 / 工具 | 例如：Kling / Veo / Remotion / FFmpeg |
| 分辨率与帧率 | 1920 × 1080 · 30fps |
| 时长 | 15s |
| 音乐 / 音效 | 来源与处理方式 |

## 3. 提示词（Prompt）

::: details 点击展开完整 Prompt
```text
在这里记录本次实验使用的核心 Prompt、镜头语言与负面提示词。
```
:::

## 4. 视频展示组件用法

### 单视频卡片（`VideoCard`）

把压缩后的 MP4 放到 `docs/public/videos/demo.mp4`（或使用 GitHub Releases 直链），在 Markdown 里直接写：

```vue
<VideoCard
  src="/videos/demo.mp4"
  title="v1.0 成片效果"
  :tags="['1080p', '30fps', 'v1']"
  caption="第一次完整串联分镜与配乐的输出结果。"
/>
```

### 双版本并排对比（`VideoCompare`）

```vue
<VideoCompare
  :left="{ src: '/videos/v1.mp4', label: 'v1 · 初始版本', note: '镜头切换偏快' }"
  :right="{ src: '/videos/v2.mp4', label: 'v2 · 优化节奏', note: '放慢转场并统一色调' }"
/>
```

## 5. 复盘与下一步

- **做得好的地方**：...
- **待改进的问题**：...
- **下一次实验方向**：...
