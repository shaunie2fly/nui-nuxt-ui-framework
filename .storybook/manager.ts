import type { Manager } from '@storybook/manager-api'
import { addons } from '@storybook/addons'

addons.setConfig({
  theme: {
    brandTitle: 'Nuxt UI Framework',
    brandUrl: 'https://ui.nuxt.com',
    brandImage: null,
    brandTarget: '_self',
  },
  sidebar: {
    showRoots: true,
    collapsed: false,
    renderLabel: (item) => {
      if (item.type === 'story') {
        return item.name
      }
      return item.name
    }
  },
  toolbar: {
    title: { hidden: false },
    zoom: { hidden: false },
    eject: { hidden: false },
    copy: { hidden: false },
    fullscreen: { hidden: false }
  }
})