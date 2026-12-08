import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Niap',
  description: '视频生成实验记录与个人随笔',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#5c6bc0' }]
  ],

  themeConfig: {
    siteTitle: 'Niap',

    nav: [
      { text: '首页', link: '/' },
      { text: '视频实验', link: '/experiments/' },
      { text: '随笔感想', link: '/notes/' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/experiments/': [
        {
          text: '视频生成实验',
          items: [
            { text: '实验目录', link: '/experiments/' },
            { text: '下班实拍 → 多世界穿越短片', link: '/experiments/office-world-swap' },
            { text: '实验记录模板', link: '/experiments/template' }
          ]
        }
      ],
      '/notes/': [
        {
          text: '随笔与感想',
          items: [
            { text: '全部随笔', link: '/notes/' },
            { text: '建站第一篇', link: '/notes/hello-world' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Niap' }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除查询',
            footer: { selectText: '选择', navigateText: '切换' }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题切换',

    footer: {
      message: '基于 VitePress 构建 · 记录视频生成实验与灵感',
      copyright: 'Copyright © 2026 Niap'
    }
  }
})
