/**
 * Mocks and Stubs for Testing
 *
 * Provides comprehensive mocking utilities for external dependencies
 * and browser APIs that are commonly used in components.
 */

import { vi } from 'vitest'

/**
 * Mock window APIs
 */
export const mockWindow = {
  /**
   * Mock window.scrollTo
   */
  scrollTo: vi.fn(),

  /**
   * Mock window.setTimeout
   */
  setTimeout: vi.fn((callback: Function, delay?: number) => {
    return global.setTimeout(callback, delay || 0)
  }),

  /**
   * Mock window.clearTimeout
   */
  clearTimeout: vi.fn((timeoutId: number) => {
    return global.clearTimeout(timeoutId)
  }),

  /**
   * Mock window.setInterval
   */
  setInterval: vi.fn((callback: Function, delay?: number) => {
    return global.setInterval(callback, delay || 0)
  }),

  /**
   * Mock window.clearInterval
   */
  clearInterval: vi.fn((intervalId: number) => {
    return global.clearInterval(intervalId)
  }),

  /**
   * Mock window.requestAnimationFrame
   */
  requestAnimationFrame: vi.fn((callback: FrameRequestCallback) => {
    return global.requestAnimationFrame(callback)
  }),

  /**
   * Mock window.cancelAnimationFrame
   */
  cancelAnimationFrame: vi.fn((animationId: number) => {
    return global.cancelAnimationFrame(animationId)
  }),

  /**
   * Mock window.getSelection
   */
  getSelection: vi.fn(() => ({
    toString: vi.fn(() => ''),
    removeAllRanges: vi.fn(),
    addRange: vi.fn(),
    getRangeAt: vi.fn(() => ({
      cloneContents: vi.fn(() => document.createDocumentFragment())
    })),
    collapse: vi.fn(),
    extend: vi.fn(),
    collapseToStart: vi.fn(),
    collapseToEnd: vi.fn(),
    containsNode: vi.fn(() => false),
    deleteFromDocument: vi.fn(),
    getRangeCount: vi.fn(() => 0),
    removeAllRanges: vi.fn(),
    toString: vi.fn(() => '')
  })),

  /**
   * Mock window.open
   */
  open: vi.fn(() => ({
    close: vi.fn(),
    focus: vi.fn(),
    blur: vi.fn(),
    postMessage: vi.fn(),
    closed: false,
    location: { href: 'about:blank' }
  })),

  /**
   * Mock window.close
   */
  close: vi.fn(),

  /**
   * Mock window.alert
   */
  alert: vi.fn(),

  /**
   * Mock window.confirm
   */
  confirm: vi.fn(() => true),

  /**
   * Mock window.prompt
   */
  prompt: vi.fn(() => null),

  /**
   * Mock window.location
   */
  location: {
    href: 'http://localhost:3000',
    origin: 'http://localhost:3000',
    protocol: 'http:',
    hostname: 'localhost',
    port: '3000',
    pathname: '/',
    search: '',
    hash: '',
    assign: vi.fn(),
    replace: vi.fn(),
    reload: vi.fn()
  },

  /**
   * Mock window.history
   */
  history: {
    length: 1,
    scrollRestoration: 'auto',
    state: null,
    back: vi.fn(),
    forward: vi.fn(),
    go: vi.fn(),
    pushState: vi.fn(),
    replaceState: vi.fn()
  },

  /**
   * Mock window.navigator
   */
  navigator: {
    userAgent: 'Mozilla/5.0 (Test Environment)',
    platform: 'Test Platform',
    language: 'en-US',
    languages: ['en-US'],
    onLine: true,
    cookieEnabled: true,
    sendBeacon: vi.fn(),
    geolocation: {
      getCurrentPosition: vi.fn(),
      watchPosition: vi.fn(),
      clearWatch: vi.fn()
    },
    mediaDevices: {
      enumerateDevices: vi.fn(() => Promise.resolve([])),
      getUserMedia: vi.fn(() => Promise.resolve({} as MediaStream))
    },
    permissions: {
      query: vi.fn(() => Promise.resolve({ state: 'granted' }))
    },
    clipboard: {
      readText: vi.fn(() => Promise.resolve('')),
      writeText: vi.fn(() => Promise.resolve())
    }
  },

  /**
   * Mock window.screen
   */
  screen: {
    width: 1920,
    height: 1080,
    availWidth: 1920,
    availHeight: 1080,
    colorDepth: 24,
    pixelDepth: 24,
    availLeft: 0,
    availTop: 0
  },

  /**
   * Mock window.devicePixelRatio
   */
  devicePixelRatio: 1,

  /**
   * Mock window.innerHeight
   */
  innerHeight: 1080,

  /**
   * Mock window.innerWidth
   */
  innerWidth: 1920,

  /**
   * Mock window.outerHeight
   */
  outerHeight: 1080,

  /**
   * Mock window.outerWidth
   */
  outerWidth: 1920,

  /**
   * Mock window.scrollY
   */
  scrollY: 0,

  /**
   * Mock window.scrollX
   */
  scrollX: 0,

  /**
   * Mock window.pageXOffset
   */
  pageXOffset: 0,

  /**
   * Mock window.pageYOffset
   */
  pageYOffset: 0,

  /**
   * Mock window.performance
   */
  performance: {
    now: vi.fn(() => Date.now()),
    mark: vi.fn(),
    measure: vi.fn(),
    getEntriesByType: vi.fn(() => []),
    getEntriesByName: vi.fn(() => []),
    clearMarks: vi.fn(),
    clearMeasures: vi.fn()
  }
}

/**
 * Mock document APIs
 */
export const mockDocument = {
  /**
   * Mock document.activeElement
   */
  activeElement: document.body,

  /**
   * Mock document.hasFocus
   */
  hasFocus: vi.fn(() => true),

  /**
   * Mock document.getElementById
   */
  getElementById: vi.fn((id: string) => {
    const element = document.createElement('div')
    element.id = id
    return element
  }),

  /**
   * Mock document.querySelector
   */
  querySelector: vi.fn((selector: string) => {
    if (selector === 'body') return document.body
    return document.createElement('div')
  }),

  /**
   * Mock document.querySelectorAll
   */
  querySelectorAll: vi.fn((selector: string) => {
    return []
  }),

  /**
   * Mock document.createElement
   */
  createElement: vi.fn((tagName: string) => {
    return document.createElement(tagName)
  }),

  /**
   * Mock document.createDocumentFragment
   */
  createDocumentFragment: vi.fn(() => {
    return document.createDocumentFragment()
  }),

  /**
   * Mock document.createTextNode
   */
  createTextNode: vi.fn((text: string) => {
    return document.createTextNode(text)
  }),

  /**
   * Mock document.createComment
   */
  createComment: vi.fn((text: string) => {
    return document.createComment(text)
  }),

  /**
   * Mock document.createEvent
   */
  createEvent: vi.fn((type: string) => {
    return new Event(type)
  }),

  /**
   * Mock document.execCommand
   */
  execCommand: vi.fn(() => true),

  /**
   * Mock document.queryCommandSupported
   */
  queryCommandSupported: vi.fn(() => true),

  /**
   * Mock document.queryCommandEnabled
   */
  queryCommandEnabled: vi.fn(() => true),

  /**
   * Mock document.queryCommandState
   */
  queryCommandState: vi.fn(() => false),

  /**
   * Mock document.queryCommandValue
   */
  queryCommandValue: vi.fn(() => ''),

  /**
   * Mock document.defaultView
   */
  defaultView: window
}

/**
 * Mock Element APIs
 */
export const mockElement = {
  /**
   * Mock Element.prototype.scrollIntoView
   */
  scrollIntoView: vi.fn(),

  /**
   * Mock Element.prototype.getBoundingClientRect
   */
  getBoundingClientRect: vi.fn(() => ({
    width: 100,
    height: 50,
    top: 0,
    left: 0,
    right: 100,
    bottom: 50,
    x: 0,
    y: 0,
    toJSON: vi.fn()
  })),

  /**
   * Mock Element.prototype.getClientRects
   */
  getClientRects: vi.fn(() => []),

  /**
   * Mock Element.prototype.scrollWidth
   */
  scrollWidth: 100,

  /**
   * Mock Element.prototype.scrollHeight
   */
  scrollHeight: 50,

  /**
   * Mock Element.prototype.scrollLeft
   */
  scrollLeft: 0,

  /**
   * Mock Element.prototype.scrollTop
   */
  scrollTop: 0,

  /**
   * Mock Element.prototype.clientLeft
   */
  clientLeft: 0,

  /**
   * Mock Element.prototype.clientTop
   */
  clientTop: 0,

  /**
   * Mock Element.prototype.clientWidth
   */
  clientWidth: 100,

  /**
   * Mock Element.prototype.clientHeight
   */
 .clientHeight: 50,

  /**
   * Mock Element.prototype.offsetWidth
   */
  offsetWidth: 100,

  /**
   * Mock Element.prototype.offsetHeight
   */
  offsetHeight: 50,

  /**
   * Mock Element.prototype.offsetLeft
   */
  offsetLeft: 0,

  /**
   * Mock Element.prototype.offsetTop
   */
  offsetTop: 0,

  /**
   * Mock Element.prototype.parentElement
   */
  parentElement: null,

  /**
   * Mock Element.prototype.parentNode
   */
  parentNode: null,

  /**
   * Mock Element.prototype.children
   */
  children: [],

  /**
   * Mock Element.prototype.childElementCount
   */
  childElementCount: 0,

  /**
   * Mock Element.prototype.firstElementChild
   */
  firstElementChild: null,

  /**
   * Mock Element.prototype.lastElementChild
   */
  lastElementChild: null,

  /**
   * Mock Element.prototype.nextElementSibling
   */
  nextElementSibling: null,

  /**
   * Mock Element.prototype.previousElementSibling
   */
  previousElementSibling: null,

  /**
   * Mock Element.prototype.classList
   */
  classList: {
    add: vi.fn(),
    remove: vi.fn(),
    contains: vi.fn(() => false),
    toggle: vi.fn(),
    replace: vi.fn()
  },

  /**
   * Mock Element.prototype.className
   */
  className: '',

  /**
   * Mock Element.prototype.id
   */
  id: '',

  /**
   * Mock Element.prototype.tagName
   */
  tagName: 'DIV',

  /**
   * Mock Element.prototype.textContent
   */
  textContent: '',

  /**
   * Mock Element.prototype.innerHTML
   */
  innerHTML: '',

  /**
   * Mock Element.prototype.outerHTML
   */
  outerHTML: '',

  /**
   * Mock Element.prototype.getAttribute
   */
  getAttribute: vi.fn((name: string) => null),

  /**
   * Mock Element.prototype.setAttribute
   */
  setAttribute: vi.fn((name: string, value: string) => {}),

  /**
   * Mock Element.prototype.removeAttribute
   */
  removeAttribute: vi.fn((name: string) => {}),

  /**
   * Mock Element.prototype.hasAttribute
   */
  hasAttribute: vi.fn((name: string) => false),

  /**
   * Mock Element.prototype.getAttributeNode
   */
  getAttributeNode: vi.fn((name: string) => null),

  /**
   * Mock Element.prototype.setAttributeNode
   */
  setAttributeNode: vi.fn((node: Attr) => {}),

  /**
   * Mock Element.prototype.removeAttributeNode
   */
  removeAttributeNode: vi.fn((node: Attr) => {}),

  /**
   * Mock Element.prototype.hasAttributeNode
   */
  hasAttributeNode: vi.fn((node: Attr) => false),

  /**
   * Mock Element.prototype.getElementsByTagName
   */
  getElementsByTagName: vi.fn((name: string) => []),

  /**
   * Mock Element.prototype.getElementsByClassName
   */
  getElementsByClassName: vi.fn((name: string) => []),

  /**
   * Mock Element.prototype.querySelector
   */
  querySelector: vi.fn((selector: string) => null),

  /**
   * Mock Element.prototype.querySelectorAll
   */
  querySelectorAll: vi.fn((selector: string) => []),

  /**
   * Mock Element.prototype.matches
   */
  matches: vi.fn((selector: string) => false),

  /**
   * Mock Element.prototype.closest
   */
  closest: vi.fn((selector: string) => null),

  /**
   * Mock Element.prototype.appendChild
   */
  appendChild: vi.fn((child: Node) => child),

  /**
   * Mock Element.prototype.insertBefore
   */
  insertBefore: vi.fn((newNode: Node, referenceNode: Node | null) => newNode),

  /**
   * Mock Element.prototype.replaceChild
   */
  replaceChild: vi.fn((newChild: Node, oldChild: Node) => oldChild),

  /**
   * Mock Element.prototype.removeChild
   */
  removeChild: vi.fn((child: Node) => child),

  /**
   * Mock Element.prototype.hasChildNodes
   */
  hasChildNodes: vi.fn(() => false),

  /**
   * Mock Element.prototype.cloneNode
   */
  cloneNode: vi.fn((deep?: boolean) => document.createElement('div')),

  /**
   * Mock Element.prototype.normalize
   */
  normalize: vi.fn(),

  /**
   * Mock Element.prototype.isSameNode
   */
  isSameNode: vi.fn((other: Node) => false),

  /**
   * Mock Element.prototype.isEqualNode
   */
  isEqualNode: vi.fn((other: Node) => false),

  /**
   * Mock Element.prototype.compareDocumentPosition
   */
  compareDocumentPosition: vi.fn((other: Node) => 0),

  /**
   * Mock Element.prototype.contains
   */
  contains: vi.fn((other: Node) => false),

  /**
   * Mock Element.prototype.dispatchEvent
   */
  dispatchEvent: vi.fn((event: Event) => true),

  /**
   * Mock Element.prototype.addEventListener
   */
  addEventListener: vi.fn((type: string, listener: EventListener, options?: boolean | AddEventListenerOptions) => {}),

  /**
   * Mock Element.prototype.removeEventListener
   */
  removeEventListener: vi.fn((type: string, listener: EventListener, options?: boolean | EventListenerOptions) => {})
}

/**
 * Apply all mocks
 */
export function applyMocks() {
  // Apply window mocks
  Object.assign(window, mockWindow)

  // Apply document mocks
  Object.assign(document, mockDocument)

  // Apply Element.prototype mocks
  Object.assign(Element.prototype, mockElement)

  // Mock ResizeObserver
  global.ResizeObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn()
  }))

  // Mock IntersectionObserver
  global.IntersectionObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn()
  }))

  // Mock MutationObserver
  global.MutationObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    disconnect: vi.fn(),
    takeRecords: vi.fn(() => [])
  }))

  // Mock PerformanceObserver
  global.PerformanceObserver = vi.fn().mockImplementation(() => ({
    observe: vi.fn(),
    disconnect: vi.fn()
  }))

  // Mock Fetch API
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Map(),
      json: () => Promise.resolve({}),
      text: () => Promise.resolve(''),
      blob: () => Promise.resolve(new Blob()),
      arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)),
      formData: () => Promise.resolve(new FormData()),
      clone: () => ({})
    })
  )

  // Mock WebSocket
  global.WebSocket = vi.fn().mockImplementation(() => ({
    readyState: 1,
    send: vi.fn(),
    close: vi.fn(),
    onopen: null,
    onmessage: null,
    onerror: null,
    onclose: null
  }))

  // Mock XMLHttpRequest
  global.XMLHttpRequest = vi.fn().mockImplementation(() => ({
    open: vi.fn(),
    send: vi.fn(),
    abort: vi.fn(),
    setRequestHeader: vi.fn(),
    getResponseHeader: vi.fn(),
    getAllResponseHeaders: vi.fn(),
    overrideMimeType: vi.fn(),
    readyState: 4,
    responseText: '',
    responseXML: null,
    status: 200,
    statusText: 'OK',
    onreadystatechange: null,
    ontimeout: null,
    onerror: null,
    onload: null,
    onloadstart: null,
    onloadend: null,
    onprogress: null,
    withCredentials: false,
    upload: {
      onprogress: null,
      onload: null,
      onerror: null,
      onabort: null
    }
  }))

  // Mock FormData
  global.FormData = vi.fn().mockImplementation(() => ({
    append: vi.fn(),
    delete: vi.fn(),
    get: vi.fn(),
    getAll: vi.fn(),
    has: vi.fn(),
    set: vi.fn(),
    entries: vi.fn(() => []),
    keys: vi.fn(() => []),
    values: vi.fn(() => []),
    forEach: vi.fn()
  }))

  // Mock URL
  global.URL = vi.fn().mockImplementation((url: string, base?: string) => {
    return {
      href: url,
      origin: base || 'http://localhost:3000',
      protocol: 'http:',
      hostname: 'localhost',
      port: '3000',
      pathname: '/',
      search: '',
      hash: '',
      username: '',
      password: '',
      searchParams: new URLSearchParams()
    }
  })

  // Mock URLSearchParams
  global.URLSearchParams = vi.fn().mockImplementation((params?: string | Record<string, string> | URLSearchParams) => {
    return {
      append: vi.fn(),
      delete: vi.fn(),
      get: vi.fn(),
      getAll: vi.fn(),
      has: vi.fn(),
      set: vi.fn(),
      entries: vi.fn(() => []),
      keys: vi.fn(() => []),
      values: vi.fn(() => []),
      forEach: vi.fn(),
      toString: vi.fn(() => ''),
      sort: vi.fn()
    }
  })

  // Mock File
  global.File = vi.fn().mockImplementation((bits, name, options?) => ({
    bits,
    name,
    options,
    size: bits.length,
    type: options?.type || '',
    lastModified: options?.lastModified || Date.now(),
    slice: vi.fn(),
    arrayBuffer: vi.fn(),
    blob: vi.fn(),
    stream: vi.fn(),
    text: vi.fn()
  }))

  // Mock Blob
  global.Blob = vi.fn().mockImplementation((bits, options?) => ({
    bits,
    options,
    size: bits.length,
    type: options?.type || '',
    slice: vi.fn(),
    arrayBuffer: vi.fn(),
    stream: vi.fn(),
    text: vi.fn()
  }))

  // Mock FileList
  global.FileList = vi.fn().mockImplementation(() => ({
    length: 0,
    item: vi.fn(),
    [Symbol.iterator]: vi.fn()
  }))

  // Mock FileReader
  global.FileReader = vi.fn().mockImplementation(() => ({
    readAsArrayBuffer: vi.fn(),
    readAsBinaryString: vi.fn(),
    readAsDataURL: vi.fn(),
    readAsText: vi.fn(),
    abort: vi.fn(),
    readyState: 0,
    result: null,
    error: null,
    onloadstart: null,
    onprogress: null,
    onload: null,
    onabort: null,
    onerror: null,
    onloadend: null
  }))
}

/**
 * Clean up mocks
 */
export function cleanupMocks() {
  vi.clearAllMocks()
  vi.restoreAllMocks()
}