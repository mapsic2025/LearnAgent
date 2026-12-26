import { defineConfig } from 'vitepress'
import translations from './translations.json'
import skills from './skills.json'
import fastmcp from './fastmcp.json'
import mcp from './mcp.json'
import sidebar from './sidebar.json'

export default defineConfig({
  title: 'LearnAgent',
  description: 'DevOps 工程师的 Agent 学习手册，含 Orca、Agent Skills、MCP 五版对照、Python 与 AWS 实验。',
  lang: 'zh-CN',
  base: '/LearnAgent/',
  head: [['link', { rel: 'icon', href: '/LearnAgent/mark.svg' }]],
  themeConfig: {
    logo: '/mark.svg',
    nav: [
      { text: 'Orca 手册', link: '/orca/intro', activeMatch: '^/orca/' },
      { text: 'MCP 手册', link: '/mcp/intro', activeMatch: '^/mcp/' },
      { text: 'Skills 手册', link: '/skills/intro', activeMatch: '^/skills/' },
      { text: '动手实验', items: [
        {text: 'Skills · JumpServer', link: '/skills/jumpserver'},
        {text: 'Orca · 健康检查', link: '/orca/lab'},
        {text: 'MCP · 五版对照', link: '/mcp/versions'},
        {text: 'Python · 告警服务', link: '/mcp/python'},
        {text: 'AWS · 5xx 排障', link: '/mcp/incident'}
      ] },
      { text: 'GitHub', link: 'https://github.com/mapsic2025/LearnAgent' }
    ],
    sidebar: {'/skills/':skills, '/orca/':sidebar, '/mcp/fastmcp/':fastmcp, '/mcp/zh/':translations, '/mcp/':mcp}, outline: { level: [2,3], label: '本页目录' },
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
    footer: { message:'LearnAgent · 非官方中文学习手册　<a href="/LearnAgent/orca/sources.html">Orca 许可</a> · <a href="/LearnAgent/mcp/sources.html">MCP 来源</a>' }
  }
})
