import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import {
  getComponentChunkLinks,
  getFontLinks,
  getIconLinks,
  getLoaderScript,
  getMetaTagsAndIconLinks
} from '@porsche-design-system/components-js/partials';

const porscheDesignSystemPlugin = () => ({
  name: 'porsche-design-system-partials',
  transformIndexHtml(html: string) {
    const head = [
      getComponentChunkLinks({
        components: ['heading', 'text', 'button', 'button-pure', 'link', 'link-pure', 'icon', 'input-search', 'select', 'table', 'tag', 'divider']
      }),
      getFontLinks(),
      getIconLinks(),
      getMetaTagsAndIconLinks({ appTitle: 'URANUS' })
    ].join('');
    return html
      .replace('</head>', head + '</head>')
      .replace('<body>', '<body>' + getLoaderScript());
  }
});

export default defineConfig({
  plugins: [react(), porscheDesignSystemPlugin()],
  base: '/',
  build: { outDir: 'dist', sourcemap: false }
});