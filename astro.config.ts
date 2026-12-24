import partytown from '@astrojs/partytown'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import purgecss from 'astro-purgecss'
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  integrations: [
    react(),
    sitemap(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
    purgecss({
      safelist: [
        'btn-info',
        'btn-light',
        'btn-sm',
        'row',
        'col-md-4',
        'col-md-8',
        'spinner-border',
        'list-group-item-action',
      ],
    }),
  ],
  vite: {
    ssr: {
      noExternal: ['react-icons'],
    },
    css: {
      preprocessorOptions: {
        scss: {
          // These warnings won't be fixed in Bootstrap v5.
          // cf.) https://github.com/twbs/bootstrap/issues/40962
          silenceDeprecations: ['color-functions', 'global-builtin', 'if-function', 'import'],
        },
      },
    },
  },
  site: 'https://db.agricolajp.dev',
})
