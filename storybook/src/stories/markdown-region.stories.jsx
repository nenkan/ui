import MarkdownRegion from '#/ui/markdown-region';
import markdownTest from '#/src/stories/TEST.md.js';
import '@nenkan/css/markdown-region.scss';

export default {
  title: 'MarkdownRegion',
  component: MarkdownRegion,
  args: {
    source: markdownTest.source,
  },
};

export const MarkdownRegionExample = {};
