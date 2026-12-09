import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '鱼窝深处',
  description: '杀丁鱼的小窝 · 服务器官方游玩手册',
  cleanUrls: true,
  head: [['link', { rel: 'icon', type: 'image/png', href: '/images/fish-favicon.png' }]],

  themeConfig: {
    logo: '/images/fish-favicon.png',
    nav: [
      { text: '首页', link: '/' },
      { text: '新人必读', link: '/rules' },
      { text: '常用指令', link: '/commands' },
      { text: '钓鱼', link: '/fishing' },
      { text: '时空乱流', link: '/dungeon' },
      { text: '组织', link: '/guild' },
    ],

    sidebar: [
      { text: '新人必读', items: [
        { text: '服务器规则', link: '/rules' },
        { text: '常用指令', link: '/commands' },
        { text: '经济系统与赚钱', link: '/economy' },
      ]},
      { text: '鱼之大陆', items: [
        { text: '生存服介绍', link: '/survival' },
        { text: '特殊结构', link: '/structures' },
        { text: '旅行计划·地标', link: '/travel' },
        { text: '资源世界', link: '/resource' },
        { text: '公用机器与地标', link: '/machines' },
      ]},
      { text: '时空乱流（副本服）', items: [
        { text: '副本服指南', link: '/dungeon' },
      ]},
      { text: '玩法系统', items: [
        { text: '钓鱼', link: '/fishing' },
        { text: '抽奖箱', link: '/crate' },
        { text: '特殊合成表', link: '/recipes' },
        { text: '季节·温度·节日', link: '/seasons' },
        { text: '组织', link: '/guild' },
      ]},
      { text: '特色功能', items: [
        { text: 'Paper 乐事', link: '/features/farmers-delight' },
        { text: '饮酒作乐', link: '/features/brewing' },
        { text: '铁砧彩色字', link: '/features/anvil-color' },
        { text: '盔甲架姿势', link: '/features/armor-stand' },
        { text: '地图画', link: '/features/map-art' },
        { text: '女仆', link: '/features/maid' },
      ]},
      { text: '玩家创作', items: [
        { text: '新苍夕', link: '/creations/newvesper' },
      ]},
    ],

    search: { provider: 'local' },

    outline: { label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',

    footer: {
      message: '杀丁鱼的小窝 · 鱼窝深处游玩手册',
      copyright: 'CC BY-NC-SA 4.0',
    },
  },
})
