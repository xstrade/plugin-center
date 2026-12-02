import { defineConfig } from 'vitepress'

import { readCatalog } from '../../scripts/catalog.mjs'

export default defineConfig({
  lang: 'zh-CN',
  title: 'XSTrade Project Center',
  description: 'XSTrade 项目与工具发布中心',
  base: '/plugin-center/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/plugins/' }
    ],
    sidebar: {
      '/plugins/': [
        {
          text: '项目',
          items: [
            { text: '项目列表', link: '/plugins/' },
            ...readCatalog().map(p => ({ text: p.name, link: '/plugins/' + p.slug }))
          ]
        }
      ]
    },
    footer: {
      message: '项目发布、下载与版本记录',
      copyright: 'Copyright © 2026 xstrade'
    },
    lastUpdated: {
      text: '最后更新'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    outline: {
      label: '本页目录'
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题'
  }
})
