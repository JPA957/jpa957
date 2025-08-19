import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // base 设置成你的github仓库名
  base: '/jpa957/',
  title: "JPA957 个人博客",
  description: "专注于AI自动化提效与智能体应用落地的技术博主。",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '主页', link: '/' },
      { text: 'Coze', link: '/coze/coze' },
      { text: '工具推荐', link: '/tools/tools' }
    ],

    sidebar: [
      {
        text: 'AI教程',
        items: [
          { text: 'coze', link: '/coze/coze' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
