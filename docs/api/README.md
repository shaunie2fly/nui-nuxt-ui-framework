# API Reference

This section provides comprehensive API documentation for the Nuxt UI Framework.

## Components API

### Elements

#### NuiButton

**Interface:**
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link' | 'destructive'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  block?: boolean
  rounded?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `click: MouseEvent`

**Slots:**
- `default`

#### NuiBadge

**Interface:**
```typescript
interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  rounded?: boolean
  dot?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`

#### NuiAvatar

**Interface:**
```typescript
interface AvatarProps {
  src?: string
  alt?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  shape?: 'circle' | 'square'
  fallback?: string
  status?: 'online' | 'offline' | 'away' | 'busy'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `error: Event`

**Slots:**
- `default`

### Forms

#### NuiInput

**Interface:**
```typescript
interface InputProps {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: boolean | string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'outline' | 'filled' | 'underlined'
  clearable?: boolean
  prefix?: string
  suffix?: string
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: string | number`
- `input: Event`
- `change: Event`
- `focus: Event`
- `blur: Event`
- `clear: void`

**Slots:**
- `prefix`
- `suffix`

#### NuiTextarea

**Interface:**
```typescript
interface TextareaProps {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: boolean | string
  resize?: 'none' | 'vertical' | 'horizontal' | 'both'
  autoResize?: boolean
  maxRows?: number
  minRows?: number
  size?: 'xs' | 'sm' | 'md' | 'lg'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: string`
- `input: Event`
- `change: Event`
- `focus: Event`
- `blur: Event`

#### NuiSelect

**Interface:**
```typescript
interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

interface SelectProps {
  modelValue?: string | number | Array<string | number>
  options?: SelectOption[]
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: boolean | string
  multiple?: boolean
  searchable?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: string | number | Array<string | number>`
- `change: string | number | Array<string | number>`
- `focus: Event`
- `blur: Event`

**Slots:**
- `option`
- `selected`

#### NuiCheckbox

**Interface:**
```typescript
interface CheckboxProps {
  modelValue?: boolean | string | number | Array
  label?: string
  disabled?: boolean
  required?: boolean
  error?: boolean | string
  indeterminate?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: boolean | string | number | Array`
- `change: boolean | string | number | Array`

#### NuiToggle

**Interface:**
```typescript
interface ToggleProps {
  modelValue?: boolean
  label?: string
  disabled?: boolean
  required?: boolean
  error?: boolean | string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: boolean`
- `change: boolean`

### Layout

#### NuiCard

**Interface:**
```typescript
interface CardProps {
  variant?: 'default' | 'outlined' | 'elevated'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  rounded?: boolean
  shadow?: boolean
  hoverable?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `header`
- `footer`

#### NuiContainer

**Interface:**
```typescript
interface ContainerProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  fluid?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`

#### NuiDivider

**Interface:**
```typescript
interface DividerProps {
  orientation?: 'horizontal' | 'vertical'
  variant?: 'solid' | 'dashed' | 'dotted'
  size?: 'sm' | 'md' | 'lg'
  class?: string
  ui?: UiConfig
}
```

### Overlay

#### NuiModal

**Interface:**
```typescript
interface ModalProps {
  open?: boolean
  title?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closable?: boolean
  dismissible?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:open: boolean`
- `close: void`

**Slots:**
- `default`
- `header`
- `footer`

#### NuiSlideover

**Interface:**
```typescript
interface SlideoverProps {
  open?: boolean
  title?: string
  position?: 'left' | 'right'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  closable?: boolean
  dismissible?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:open: boolean`
- `close: void`

**Slots:**
- `default`
- `header`
- `footer`

#### NuiPopover

**Interface:**
```typescript
interface PopoverProps {
  open?: boolean
  trigger?: 'click' | 'hover' | 'focus'
  placement?: 'top' | 'bottom' | 'left' | 'right'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:open: boolean`

**Slots:**
- `trigger`
- `content`

### Data Display

#### NuiTable

**Interface:**
```typescript
interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  filterable?: boolean
  width?: string
}

interface TableProps {
  data?: any[]
  columns?: TableColumn[]
  sortable?: boolean
  filterable?: boolean
  paginated?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `sort: { key: string, direction: 'asc' | 'desc' }`
- `filter: { key: string, value: any }`
- `page-change: number`

**Slots:**
- `default`
- `header`
- `footer`
- `empty`

#### NuiDescriptionList

**Interface:**
```typescript
interface DescriptionItem {
  term: string
  description: string
}

interface DescriptionListProps {
  items?: DescriptionItem[]
  layout?: 'horizontal' | 'vertical'
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`

#### NuiStats

**Interface:**
```typescript
interface StatsProps {
  title?: string
  value?: string | number
  change?: {
    value: number
    type: 'increase' | 'decrease'
  }
  trend?: 'up' | 'down' | 'stable'
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `title`
- `value`
- `change`

### Navigation

#### NuiTabs

**Interface:**
```typescript
interface TabItem {
  label: string
  value: string
  disabled?: boolean
  icon?: string
}

interface TabsProps {
  modelValue?: string
  items?: TabItem[]
  orientation?: 'horizontal' | 'vertical'
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:modelValue: string`
- `change: string`

**Slots:**
- `default`
- `tab`

#### NuiBreadcrumbs

**Interface:**
```typescript
interface BreadcrumbItem {
  label: string
  href?: string
  icon?: string
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[]
  separator?: string
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `separator`

#### NuiPagination

**Interface:**
```typescript
interface PaginationProps {
  current?: number
  total?: number
  perPage?: number
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `update:current: number`
- `update:perPage: number`
- `change: { current: number, perPage: number }`

### Feedback

#### NuiAlert

**Interface:**
```typescript
interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  description?: string
  closable?: boolean
  icon?: boolean
  class?: string
  ui?: UiConfig
}
```

**Events:**
- `close: void`

**Slots:**
- `default`
- `title`
- `description`
- `icon`

#### NuiSkeleton

**Interface:**
```typescript
interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded'
  width?: string | number
  height?: string | number
  animated?: boolean
  class?: string
  ui?: UiConfig
}
```

#### NuiEmptyState

**Interface:**
```typescript
interface EmptyStateProps {
  title?: string
  description?: string
  icon?: string
  actions?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `title`
- `description`
- `icon`
- `actions`

#### NuiProgressBar

**Interface:**
```typescript
interface ProgressBarProps {
  value?: number
  max?: number
  showLabel?: boolean
  variant?: 'default' | 'success' | 'warning' | 'error'
  animated?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`

### Marketing

#### NuiHero

**Interface:**
```typescript
interface HeroProps {
  title?: string
  description?: string
  alignment?: 'left' | 'center' | 'right'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  overlay?: boolean
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `title`
- `description`
- `actions`

#### NuiFeatureCards

**Interface:**
```typescript
interface FeatureCardItem {
  title: string
  description: string
  icon?: string
  image?: string
}

interface FeatureCardsProps {
  items?: FeatureCardItem[]
  columns?: 1 | 2 | 3 | 4
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `card`

#### NuiPricingGrid

**Interface:**
```typescript
interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
  button?: {
    label: string
    variant?: string
  }
}

interface PricingGridProps {
  tiers?: PricingTier[]
  class?: string
  ui?: UiConfig
}
```

**Slots:**
- `default`
- `tier`

## Composables API

### useTheme

**Interface:**
```typescript
interface ThemeConfig {
  theme: 'light' | 'dark' | 'auto'
  set: (theme: 'light' | 'dark' | 'auto') => void
  toggle: () => void
  current: Ref<'light' | 'dark'>
  isDark: Ref<boolean>
  isLight: Ref<boolean>
}

function useTheme(): ThemeConfig
```

### useComponentVariants

**Interface:**
```typescript
interface VariantConfig {
  base: string
  variants: Record<string, Record<string, string>>
  sizes: Record<string, string>
}

function useComponentVariants(
  config: VariantConfig,
  props: { variant?: string; size?: string; class?: string }
): string
```

### useAccessibility

**Interface:**
```typescript
interface AccessibilityConfig {
  reducedMotion: Ref<boolean>
  prefersReducedMotion: () => boolean
  announceToScreenReader: (message: string) => void
  trapFocus: (element: HTMLElement) => () => void
  manageFocus: (options: FocusOptions) => void
}

function useAccessibility(): AccessibilityConfig
```

### useNui

**Interface:**
```typescript
interface NuiConfig {
  theme: 'light' | 'dark' | 'auto'
  tokens: Record<string, any>
  events: {
    onThemeChange: Array<(theme: string) => void>
    emitThemeChange: (theme: string) => void
  }
  setTheme: (theme: 'light' | 'dark' | 'auto') => void
}

function useNui(): NuiConfig
```

## Types

### UiConfig

```typescript
interface UiConfig {
  base?: string
  variants?: Record<string, any>
  sizes?: Record<string, any>
  focus?: string
  disabled?: string
  error?: string
  // ... other config properties
}
```

### ComponentSize

```typescript
type ComponentSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
```

### ComponentVariant

```typescript
type ComponentVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'ghost'
  | 'link'
  | 'destructive'
  | 'outline'
  | 'filled'
  | 'underlined'
```

## Module Options

### ModuleOptions

```typescript
interface ModuleOptions {
  theme?: 'light' | 'dark' | 'auto'
  tokens?: {
    colors?: Record<string, string>
    spacing?: Record<string, string>
    typography?: Record<string, string>
    borderRadius?: Record<string, string>
    shadows?: Record<string, string>
  }
  css?: boolean
  components?: boolean
  composables?: boolean
  accessibility?: {
    ariaLabels?: boolean
    keyboardNav?: boolean
    reducedMotion?: boolean
  }
  dev?: {
    devtools?: boolean
    hmr?: boolean
  }
}
```

## Runtime Config

### NuiRuntimeConfig

```typescript
interface NuiRuntimeConfig {
  theme: 'light' | 'dark' | 'auto'
  tokens: Record<string, any>
  css: boolean
  components: boolean
  composables: boolean
  accessibility: {
    ariaLabels: boolean
    keyboardNav: boolean
    reducedMotion: boolean
  }
}
```