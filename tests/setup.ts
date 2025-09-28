import { vi } from 'vitest'
import { config } from '@vue/test-utils'

// Global test setup
beforeEach(() => {
  // Reset mocks
  vi.clearAllMocks()

  // Set up console spy for error testing
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => {
  // Clean up after each test
  vi.restoreAllMocks()
})

// Configure Vue Test Utils
config.global.stubs = {
  transition: true,
  'transition-group': true
}

// Test utilities
export function createTestWrapper(component: any, props = {}, slots = {}) {
  return {
    component,
    props,
    slots,
    global: {
      stubs: {
        transition: true,
        'transition-group': true
      }
    }
  }
}

// Mock Headless UI components
vi.mock('@headlessui/vue', () => ({
  Menu: { Button: 'MenuButton', Items: 'MenuItems', Item: 'MenuItem' },
  Popover: { Button: 'PopoverButton', Panel: 'PopoverPanel' },
  Dialog: { Title: 'DialogTitle', Description: 'DialogDescription' },
  Combobox: { Input: 'ComboboxInput', Options: 'ComboboxOptions', Option: 'ComboboxOption' },
  Listbox: { Button: 'ListboxButton', Options: 'ListboxOptions', Option: 'ListboxOption' },
  Switch: { Label: 'SwitchLabel' },
  Tabs: { Group: 'TabsGroup', List: 'TabsList', Tab: 'TabsTab', Panels: 'TabsPanels', Panel: 'TabsPanel' },
  Transition: { Child: 'TransitionChild' }
}))

// Setup minimal DOM globals for testing
if (typeof global.window === 'undefined') {
  global.window = global
}

if (typeof global.document === 'undefined') {
  global.document = {
    createElement: vi.fn(() => new Element()),
    querySelector: vi.fn(() => null),
    querySelectorAll: vi.fn(() => []),
    getElementById: vi.fn(() => null),
    createComment: vi.fn((data) => ({
      data,
      nodeType: 8,
      nodeName: '#comment',
      parentNode: null,
      ownerDocument: global.document
    })),
    createTextNode: vi.fn((text) => ({
      nodeType: 3,
      nodeName: '#text',
      textContent: text,
      parentNode: null,
      ownerDocument: global.document
    })),
    body: {},
    documentElement: { tagName: 'HTML' }
  } as any
}

if (typeof global.Element === 'undefined') {
  global.Element = class Element {
    constructor() {
      this.ownerDocument = global.document
    }

    getAttribute() {
      return null
    }

    setAttribute() {}
    hasAttribute() {
      return false
    }

    removeAttribute() {}
    addEventListener() {}
    removeEventListener() {}
    dispatchEvent() {
      return true
    }

    get classList() {
      return { add: vi.fn(), remove: vi.fn(), contains: vi.fn(() => false) }
    }

    get children() {
      return []
    }

    get parentElement() {
      return null
    }

    get parentNode() {
      return null
    }

    get textContent() {
      return ''
    }

    set textContent(value) {}
    get innerHTML() {
      return ''
    }

    set innerHTML(value) {}
    get outerHTML() {
      return ''
    }

    set outerHTML(value) {}
    get tagName() {
      return 'DIV'
    }

    querySelector() {
      return null
    }

    querySelectorAll() {
      return []
    }

    getBoundingClientRect() {
      return { width: 100, height: 50, top: 0, left: 0, right: 100, bottom: 50, x: 0, y: 0 }
    }

    scrollIntoView() {}
    cloneNode() {
      return new Element()
    }

    hasChildNodes() {
      return false
    }

    appendChild() {
      return this
    }

    removeChild() {
      return this
    }

    insertBefore() {
      return this
    }

    replaceChild() {
      return this
    }
  }
}

if (typeof global.SVGElement === 'undefined') {
  global.SVGElement = class SVGElement extends Element {
    get tagName() {
      return 'svg'
    }
  }
}

// Mock window APIs
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
})

Object.defineProperty(window, 'getComputedStyle', {
  value: vi.fn(() => ({
    getPropertyValue: vi.fn(() => '')
  }))
})

// Mock observers
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

// Mock document.createComment
const originalCreateComment = document.createComment
document.createComment = vi.fn((data) => {
  if (typeof data === 'string') {
    return {
      data,
      nodeType: 8,
      nodeName: '#comment',
      parentNode: null,
      ownerDocument: document
    }
  }
  return originalCreateComment.call(document, data)
})
