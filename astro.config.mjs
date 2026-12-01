import { defineConfig } from 'astro/config';

// Static output, no adapter: the build produces plain HTML/CSS/JS in dist/.
export default defineConfig({
  site: 'https://akendehooldus.ee',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'auto',
    format: 'directory',
  },
});
