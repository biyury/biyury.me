import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://biyury.me',
  output: 'static',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    remarkRehype: {
      footnoteLabel: 'Footnotes',
      footnoteLabelTagName: 'h2',
      footnoteLabelProperties: { className: ['footnotes-heading'] },
      footnoteBackLabel: 'Back to text',
    },
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
