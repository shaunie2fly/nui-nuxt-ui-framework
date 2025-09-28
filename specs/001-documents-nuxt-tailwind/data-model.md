# Data Model: Nuxt UI Framework (Nui)

## Component Entity Model

### Component Base Entity
```typescript
interface BaseComponent {
  id: string;           // Unique identifier (e.g., 'nui-button')
  name: string;         // Display name (e.g., 'NuiButton')
  category: ComponentCategory;
  priority: ImplementationPriority;
  description: string;
  isInteractive: boolean;
  headlessPrimitive?: string;  // @headlessui/vue primitive name
  accessibilityRequirements: AccessibilitySpec;
  variants: ComponentVariant[];
  props: ComponentProp[];
  slots: ComponentSlot[];
  events: ComponentEvent[];
  examples: UsageExample[];
}
```

### Component Categories
```typescript
enum ComponentCategory {
  ELEMENTS = 'elements',
  FORMS = 'forms',
  OVERLAYS = 'overlays',
  LAYOUT = 'layout',
  DATA_DISPLAY = 'data-display',
  NAVIGATION = 'navigation'
}
```

### Implementation Priority
```typescript
enum ImplementationPriority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}
```

### Component Variant
```typescript
interface ComponentVariant {
  name: string;           // e.g., 'primary', 'secondary', 'danger'
  description: string;
  defaultClasses: string;  // Tailwind classes
  uiConfig: UiConfig;     // Structured styling object
}
```

### UI Configuration Structure
```typescript
interface UiConfig {
  wrapper?: string;      // Root element classes
  trigger?: string;       // Interactive trigger classes
  panel?: string;        // Dropdown/modal panel classes
  content?: string;       // Main content area classes
  header?: string;       // Header section classes
  body?: string;          // Body section classes
  footer?: string;       // Footer section classes
  item?: string;         // List item classes
  icon?: string;          // Icon container classes
  label?: string;         // Label text classes
  input?: string;         // Input element classes
  // ... component-specific parts
}
```

### Component Properties
```typescript
interface ComponentProp {
  name: string;
  type: PropType;
  required: boolean;
  default?: any;
  description: string;
  validator?: (value: any) => boolean;
}

type PropType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'array'
  | 'object'
  | 'function'
  | { [key: string]: any }; // Complex types
```

### Component Slots
```typescript
interface ComponentSlot {
  name: string;
  description: string;
  default?: string;       // Default content if any
  scope?: SlotScope;      // Scoped slot data
}

interface SlotScope {
  [key: string]: {
    type: string;
    description: string;
  };
}
```

### Component Events
```typescript
interface ComponentEvent {
  name: string;
  payload?: EventPayload;
  description: string;
}

interface EventPayload {
  [key: string]: {
    type: string;
    required: boolean;
    description: string;
  };
}
```

### Accessibility Specification
```typescript
interface AccessibilitySpec {
  wcagLevel: '2.1.AA' | '2.1.AAA';
  roles: AriaRole[];
  states: AriaState[];
  properties: AriaProperty[];
  keyboardNavigation: KeyboardPattern[];
  screenReaderSupport: ScreenReaderPattern[];
}

interface AriaRole {
  role: string;
  description: string;
  conditions?: string[];
}

interface AriaState {
  state: string;
  description: string;
  trigger: string;
}

interface AriaProperty {
  property: string;
  description: string;
  value: string | (() => string);
}
```

### Usage Example
```typescript
interface UsageExample {
  title: string;
  description: string;
  template: string;
  script?: string;
  variants?: string[];
}
```

## Design Token System

### Token Categories
```typescript
interface DesignTokens {
  colors: ColorTokens;
  typography: TypographyTokens;
  spacing: SpacingTokens;
  radii: RadiusTokens;
  shadows: ShadowTokens;
  animations: AnimationTokens;
  zIndex: ZIndexTokens;
}
```

### Color Tokens
```typescript
interface ColorTokens {
  brand: BrandColors;
  semantic: SemanticColors;
  neutral: NeutralColors;
  feedback: FeedbackColors;
}

interface BrandColors {
  50: string;  // Lightest
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;  // Darkest
}

interface SemanticColors {
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
  accent: string;
  accentForeground: string;
  muted: string;
  mutedForeground: string;
  background: string;
  foreground: string;
  border: string;
  ring: string;
  destructive: string;
  destructiveForeground: string;
}
```

### Typography Tokens
```typescript
interface TypographyTokens {
  fontFamily: {
    sans: string[];
    mono: string[];
    serif?: string[];
  };
  fontSize: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
    '6xl': string;
  };
  fontWeight: {
    light: string;
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
    extrabold: string;
  };
  lineHeight: {
    tight: string;
    normal: string;
    relaxed: string;
    loose: string;
  };
  letterSpacing: {
    tight: string;
    normal: string;
    wide: string;
  };
}
```

### Component Catalog State

```typescript
interface ComponentCatalog {
  components: BaseComponent[];
  tokens: DesignTokens;
  globalConfig: GlobalConfig;
  version: string;
  lastUpdated: string;
}

interface GlobalConfig {
  defaultVariants: { [componentName: string]: string };
  globalUiConfig: { [componentName: string]: UiConfig };
  themeConfig: ThemeConfig;
}
```

### Theme Configuration
```typescript
interface ThemeConfig {
  defaultTheme: 'light' | 'dark';
  themes: {
    light: ThemeVariant;
    dark: ThemeVariant;
  };
  storageKey?: string;  // For persistence
  respectSystemPreference: boolean;
}

interface ThemeVariant {
  colors: Partial<ColorTokens>;
  extensions?: { [key: string]: any };
}
```

## Validation Rules

### Component Validation
```typescript
interface ComponentValidation {
  naming: {
    prefix: string;  // 'Nui'
    pattern: RegExp; // /^Nui[A-Z]/
  };
  props: {
    requiredForInteractive: string[];  // ['aria-label', 'aria-labelledby']
    modelValuePattern: RegExp;         // /^modelValue$/
    eventNaming: RegExp;               // /^[a-z][a-z-]*$/
  };
  accessibility: {
    minColorContrast: number;  // 4.5
    keyboardNavigation: boolean;
    screenReaderCompatible: boolean;
  };
  performance: {
    maxBundleSize: number;  // in bytes
    maxRenderTime: number;  // in ms
  };
}
```

### State Management
```typescript
interface ComponentState {
  // For form components
  formValue?: any;
  isValid?: boolean;
  isDirty?: boolean;
  isTouched?: boolean;

  // For interactive components
  isOpen?: boolean;
  isActive?: boolean;
  isSelected?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;

  // For overlay components
  isModal?: boolean;
  focusTrap?: boolean;
  returnFocus?: boolean;
}
```

This data model provides a comprehensive foundation for implementing the Nuxt UI Framework component system, ensuring consistency, type safety, and adherence to the constitutional requirements.