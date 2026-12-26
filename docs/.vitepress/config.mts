import { defineConfig } from 'vitepress'
import sidebar from './sidebar.json'

export default defineConfig({
  title: 'LearnAgent',
  description: 'DevOps 工程师的 Agent 学习手册，含 Orca 中文指南、实验与故障排查。',
  lang: 'zh-CN',
  base: '/LearnAgent/',
  head: [['link', { rel: 'icon', href: '/LearnAgent/mark.svg' }]],
  themeConfig: {
    logo: '/mark.svg',
    nav: [
      { text: 'Orca 手册', link: '/orca/intro' },
      { text: '动手实验', link: '/orca/lab' },
      { text: '排查问题', link: '/orca/trouble' },
      { text: '中英索引', link: '/orca/sources' }
    ],
    sidebar, outline: { level: [2,3], label: '本页目录' },
    docFooter: {prev:'上一篇',next:'下一篇'},
    sidebarMenuLabel: '全书目录', returnToTopLabel: '回到顶部',
    darkModeSwitchLabel:'主题', lightModeSwitchTitle:'切换到浅色',darkModeSwitchTitle:'切换到深色',
    search: { provider: 'local', options: {
      miniSearch: {
        options: { tokenize: (s) => s.match(/[\u3400-\u9fff]|[a-zA-Z0-9_]+/g) || [] },
        searchOptions: {combineWith:'AND', fuzzy:false, prefix: true}
      },
      translations: {
        button: { buttonText: '搜索手册',buttonAriaLabel:'搜索手册' },
        modal: { noResultsText:'没有找到相关章节', resetButtonTitle:'清空搜索',
          footer: {selectText:'选择',navigateText:'切换',closeText:'关闭'} }
      }
    }},
    footer: { message:'LearnAgent · 非官方中文学习手册　<a href="/LearnAgent/orca/sources.html">来源与许可</a>' }
  }
})
