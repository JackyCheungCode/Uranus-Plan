const {themes: prismThemes} = require('prism-react-renderer');

const config = {
  title: 'URANUS',
  tagline: 'Global Growth Playbook',
  favicon: 'img/favicon.svg',
  url: 'https://uranus-plan.pages.dev',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  i18n: {defaultLocale: 'zh-CN', locales: ['zh-CN', 'en']},
  presets: [
    ['classic', {
      docs: {routeBasePath: 'playbook', sidebarPath: './sidebars.js', editUrl: undefined},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    image: 'img/uranus-social-card.svg',
    navbar: {
      title: 'URANUS',
      logo: {alt: 'URANUS mark', src: 'img/logo.svg'},
      items: [
        {to: '/playbook', label: 'Playbook', position: 'left'},
        {to: '/playbook/strategy', label: 'Strategy', position: 'left'},
        {to: '/playbook/lead-generation', label: 'Lead Generation', position: 'left'},
        {href: 'https://github.com/JackyCheungCode/Uranus-Plan', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {title: 'Workspace', items: [{label: 'Growth Playbook', to: '/playbook'}]},
        {title: 'Resources', items: [{label: 'GitHub Repository', href: 'https://github.com/JackyCheungCode/Uranus-Plan'}]},
      ],
      copyright: 'URANUS · GLOBAL WHEEL BUSINESS',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
    colorMode: {defaultMode: 'light', disableSwitch: false, respectPrefersColorScheme: true},
  },
};

module.exports = config;
