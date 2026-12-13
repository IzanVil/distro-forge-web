import { defineEcConfig } from '@astrojs/starlight/expressive-code';

export default defineEcConfig({
  plugins: [
    {
      name: 'keep-code-untranslated',
      hooks: {
        postprocessRenderedBlock: ({ renderData }) => {
          renderData.blockAst.properties.translate = 'no';
        },
      },
    },
  ],
});
