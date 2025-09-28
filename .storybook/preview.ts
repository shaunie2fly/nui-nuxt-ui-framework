import type { Preview } from '@storybook/vue3'
import '../src/assets/css/main.css'

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#1a1a1a',
        },
      ],
    },
    viewport: {
      defaultViewport: 'desktop',
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '375px',
            height: '667px',
          },
        },
        tablet: {
          name: 'Tablet',
          styles: {
            width: '768px',
            height: '1024px',
          },
        },
        desktop: {
          name: 'Desktop',
          styles: {
            width: '1920px',
            height: '1080',
          },
        },
      },
    },
    docs: {
      source: {
        type: 'code',
      },
      extractComponentDescription: (component, { notes }) => {
        if (notes) {
          return typeof notes === 'string' ? notes : notes.markdown || notes.text
        }
        return null
      }
    },
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true
          },
          {
            id: 'heading-order',
            enabled: true
          },
          {
            id: 'label',
            enabled: true
          },
          {
            id: 'button-name',
            enabled: true
          }
        ]
      },
      manual: true
    }
  },
  tags: ['autodocs', 'autodocs'],
  decorators: [
    (Story, context) => {
      // Set theme based on story parameters
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light'

      return {
        setup() {
          return () => h('div', {
            class: theme === 'dark' ? 'dark' : '',
            'data-theme': theme
          }, h(Story))
        }
      }
    }
  ],
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'moon',
        items: [
          {
            value: 'light',
            icon: 'sun',
            title: 'Light',
          },
          {
            value: 'dark',
            icon: 'moon',
            title: 'Dark',
          },
        ],
        dynamicTitle: true,
      },
    },
  },
}

export default preview