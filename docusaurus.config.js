const {themes: prismThemes} = require('prism-react-renderer');
const config = {
  title: 'URANUS 轮毂业务运营手册',
  tagline: '轮毂行业专业知识 · 外贸流程 · 标准作业',
  favicon: 'img/favicon.svg',
  url: 'https://uranus-plan.pages.dev',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: {defaultLocale: 'zh-CN', locales: ['zh-CN']},
  presets: [['classic', {docs: {routeBasePath: 'playbook', sidebarPath: './sidebars.js'}, blog: false, theme: {customCss: './src/css/custom.css'}}]],
  themeConfig: {
    image: 'img/uranus-social-card.svg',
    navbar: {
      title: 'URANUS',
      logo: {alt: 'URANUS 标志', src: 'img/logo.svg'},
      items: [
        {to: '/playbook', label: '运营手册', position: 'left'},
        {to: '/playbook/strategy', label: '战略与业务', position: 'left'},
        {to: '/playbook/lead-generation', label: '市场与获客', position: 'left'},
        {to: '/playbook/technical', label: '产品技术', position: 'left'},
        {to: '/playbook/sop', label: 'SOP 与培训', position: 'left'},
        {href: 'https://github.com/JackyCheungCode/Uranus-Plan', label: '文档仓库', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: '业务手册', items: [{label: '运营手册首页', to: '/playbook'}, {label: '四大业务线', to: '/playbook/strategy/business-lines'}]},
        {title: '资源', items: [{label: 'GitHub 文档仓库', href: 'https://github.com/JackyCheungCode/Uranus-Plan'}]},
      ],
      copyright: 'URANUS · 轮毂全球业务运营体系',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    colorMode: {defaultMode: 'light', disableSwitch: false, respectPrefersColorScheme: true},
  },
};
module.exports = config;
