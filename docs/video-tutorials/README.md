# Video Tutorials & Walkthrough Guides

This section provides comprehensive scripts and guides for creating video tutorials showcasing the Nuxt UI Framework's major features and capabilities.

## Tutorial Series Overview

### 1. Getting Started with Nuxt UI Framework
**Duration:** 15 minutes
**Level:** Beginner

#### Script Outline:
1. **Introduction** (0:00-1:00)
   - What is Nuxt UI Framework?
   - Key features and benefits
   - Who this framework is for

2. **Installation & Setup** (1:00-3:00)
   - Creating a new Nuxt project
   - Installing the framework
   - Basic configuration

3. **First Component** (3:00-6:00)
   - Using NuiButton
   - Basic props and variants
   - Styling options

4. **Theme Setup** (6:00-9:00)
   - Light/dark mode
   - Custom themes
   - System preferences

5. **Building a Simple UI** (9:00-14:00)
   - Creating a card layout
   - Adding forms
   - Responsive design

6. **Next Steps** (14:00-15:00)
   - Documentation resources
   - Community links
   - What's coming next

#### Code Examples:
```bash
# Installation
npx nuxi@latest init my-app
cd my-app
npm install
npm install @nuxt/ui-framework
```

```vue
<!-- app.vue -->
<template>
  <div class="min-h-screen bg-background text-foreground">
    <NuiContainer>
      <NuiCard>
        <template #header>
          <h1 class="text-2xl font-bold">Welcome to NUI</h1>
        </template>
        <NuiButton @click="showAlert">
          Click me!
        </NuiButton>
      </NuiCard>
    </NuiContainer>
  </div>
</template>

<script setup>
const showAlert = () => {
  alert('Hello from Nuxt UI Framework!')
}
</script>
```

---

### 2. Component Deep Dive: Forms & Inputs
**Duration:** 20 minutes
**Level:** Intermediate

#### Script Outline:
1. **Introduction** (0:00-1:30)
   - Overview of form components
   - Validation strategies
   - Accessibility features

2. **Basic Inputs** (1:30-5:00)
   - NuiInput variations
   - Textareas and selects
   - Labels and placeholders

3. **Form Validation** (5:00-9:00)
   - Built-in validation
   - Custom validators
   - Error messaging

4. **Advanced Forms** (9:00-14:00)
   - Form layouts
   - Conditional fields
   - Multi-step forms

5. **Accessibility** (14:00-17:00)
   - ARIA attributes
   - Keyboard navigation
   - Screen reader support

6. **Real-world Example** (17:00-19:30)
   - User registration form
   - Profile editing
   - Search forms

#### Code Examples:
```vue
<template>
  <NuiCard>
    <template #header>
      <h2>User Registration</h2>
    </template>

    <form @submit.prevent="handleSubmit">
      <div class="space-y-4">
        <NuiInput
          v-model="form.email"
          label="Email"
          type="email"
          :error="errors.email"
          required
        />

        <NuiInput
          v-model="form.password"
          label="Password"
          type="password"
          :error="errors.password"
          required
        />

        <NuiButton type="submit" :loading="loading">
          Register
        </NuiButton>
      </div>
    </form>
  </NuiCard>
</template>

<script setup>
const form = ref({
  email: '',
  password: ''
})

const errors = ref({})
const loading = ref(false)

const validate = () => {
  const newErrors = {}

  if (!form.value.email) {
    newErrors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    newErrors.email = 'Please enter a valid email'
  }

  if (!form.value.password) {
    newErrors.password = 'Password is required'
  } else if (form.value.password.length < 8) {
    newErrors.password = 'Password must be at least 8 characters'
  }

  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

const handleSubmit = async () => {
  if (!validate()) return

  loading.value = true
  try {
    // Submit form
    await submitForm(form.value)
  } catch (error) {
    console.error('Submission failed:', error)
  } finally {
    loading.value = false
  }
}
</script>
```

---

### 3. Advanced Theming & Customization
**Duration:** 25 minutes
**Level:** Advanced

#### Script Outline:
1. **Introduction** (0:00-2:00)
   - Theme system overview
   - Design tokens
   - Customization approaches

2. **Design Tokens** (2:00-6:00)
   - CSS custom properties
   - Tailwind integration
   - Creating custom tokens

3. **Theme Variants** (6:00-11:00)
   - Light/dark themes
   - Custom color schemes
   - Brand theming

4. **Component Styling** (11:00-16:00)
   - Using the `ui` prop
   - Custom classes
   - Override strategies

5. **Dynamic Themes** (16:00-21:00)
   - Runtime theme switching
   - User preferences
   - Theme persistence

6. **Real-world Application** (21:00-24:00)
   - Multi-brand application
   - White-label solutions
   - Theme marketplace

#### Code Examples:
```css
/* assets/css/custom-theme.css */
@import url('@nuxt/ui-framework/assets/css/main.css');

:root {
  /* Custom brand colors */
  --color-primary: 139 92 246; /* violet-500 */
  --color-primary-foreground: 255 255 255;

  /* Custom spacing scale */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  /* Custom border radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
}

[data-theme="dark"] {
  --color-primary: 167 139 250; /* violet-400 */
}

/* Custom component variants */
.nui-button[data-variant="brand"] {
  background-color: rgb(var(--color-primary));
  color: rgb(var(--color-primary-foreground));
}
```

```vue
<template>
  <div :data-theme="currentTheme">
    <div class="flex gap-2 mb-4">
      <NuiButton
        v-for="theme in themes"
        :key="theme"
        :variant="currentTheme === theme ? 'primary' : 'outline'"
        @click="switchTheme(theme)"
      >
        {{ theme }}
      </NuiButton>
    </div>

    <NuiCard>
      <NuiButton variant="brand">
        Brand Button
      </NuiButton>
    </NuiCard>
  </div>
</template>

<script setup>
const themes = ['light', 'dark', 'brand']
const currentTheme = ref('light')

const switchTheme = (theme) => {
  currentTheme.value = theme
  localStorage.setItem('preferred-theme', theme)

  // Update document
  document.documentElement.setAttribute('data-theme', theme)
}

onMounted(() => {
  // Load saved theme
  const savedTheme = localStorage.getItem('preferred-theme')
  if (savedTheme && themes.includes(savedTheme)) {
    switchTheme(savedTheme)
  }
})
</script>
```

---

### 4. Performance Optimization Guide
**Duration:** 18 minutes
**Level:** Advanced

#### Script Outline:
1. **Introduction** (0:00-1:30)
   - Performance importance
   - Common bottlenecks
   - Optimization strategies

2. **Bundle Analysis** (1:30-4:30)
   - Using the bundle analyzer
   - Tree-shaking
   - Code splitting

3. **Lazy Loading** (4:30-8:00)
   - Component lazy loading
   - Route-based splitting
   - Dynamic imports

4. **Rendering Optimization** (8:00-12:00)
   - Virtual scrolling
   - Memoization
   - Debouncing

5. **Monitoring** (12:00-15:00)
   - Performance metrics
   - User experience scores
   - Production monitoring

6. **Case Study** (15:00-17:30)
   - Before/after comparison
   - Real-world results
   - Lessons learned

#### Code Examples:
```vue
<template>
  <div>
    <!-- Lazy loaded heavy component -->
    <NuiLazyComponent>
      <HeavyDataVisualization />
    </NuiLazyComponent>

    <!-- Virtualized list -->
    <NuiVirtualList
      :items="largeDataset"
      :item-size="50"
      :buffer="10"
    >
      <template #default="{ item }">
        <NuiListItem :item="item" />
      </template>
    </NuiVirtualList>

    <!-- Debounced search -->
    <NuiInput
      v-model="searchQuery"
      placeholder="Search..."
      @input="handleSearch"
    />
  </div>
</template>

<script setup>
import { useDebounceFn } from '@vueuse/core'

const largeDataset = ref([])
const searchQuery = ref('')

// Debounced search handler
const handleSearch = useDebounceFn((query) => {
  performSearch(query)
}, 300)

// Optimized component with memoization
const OptimizedComponent = defineComponent({
  props: ['data'],
  setup(props) {
    const processedData = computed(() => {
      return props.data.map(item => ({
        ...item,
        formatted: formatItem(item)
      }))
    })

    return { processedData }
  }
})
</script>
```

---

### 5. Building a Complete Application
**Duration:** 30 minutes
**Level:** Intermediate

#### Script Outline:
1. **Introduction** (0:00-2:00)
   - Project overview
   - Tech stack
   - Features to build

2. **Project Setup** (2:00-5:00)
   - Initial configuration
   - Folder structure
   - Development workflow

3. **Layout Components** (5:00-10:00)
   - Navigation system
   - Header and footer
   - Responsive grid

4. **Core Features** (10:00-18:00)
   - Authentication
   - Data fetching
   - Form handling

5. **Advanced Features** (18:00-25:00)
   - Real-time updates
   - State management
   - Performance optimizations

6. **Deployment** (25:00-28:00)
   - Build process
   - Hosting options
   - CI/CD pipeline

7. **Conclusion** (28:00-30:00)
   - Recap of what was built
   - Key learnings
   - Next steps

#### Code Examples:
```vue
<!-- layouts/default.vue -->
<template>
  <div class="min-h-screen bg-background">
    <NuiHeader class="border-b">
      <template #left>
        <NuiButton variant="ghost" to="/">
          <NuiIcon name="home" class="mr-2" />
          MyApp
        </NuiButton>
      </template>

      <template #right>
        <template v-if="isAuthenticated">
          <NuiDropdown :items="userMenuItems">
            <NuiAvatar :src="user.avatar" :alt="user.name" />
          </NuiDropdown>
        </template>
        <template v-else>
          <NuiButton to="/login">Login</NuiButton>
        </template>
      </template>
    </NuiHeader>

    <NuiContainer class="py-6">
      <slot />
    </NuiContainer>

    <NuiFooter class="border-t">
      <NuiContainer>
        <div class="flex justify-between items-center">
          <p>&copy; 2024 MyApp. All rights reserved.</p>
          <NuiThemeToggle />
        </div>
      </NuiContainer>
    </NuiFooter>
  </div>
</template>

<script setup>
const { isAuthenticated, user } = useAuth()

const userMenuItems = [
  {
    label: 'Profile',
    icon: 'user',
    to: '/profile'
  },
  {
    label: 'Settings',
    icon: 'settings',
    to: '/settings'
  },
  {
    type: 'separator'
  },
  {
    label: 'Logout',
    icon: 'log-out',
    onClick: handleLogout
  }
]

const handleLogout = async () => {
  await logout()
  navigateTo('/login')
}
</script>
```

---

### 6. Testing & Debugging
**Duration:** 22 minutes
**Level:** Intermediate

#### Script Outline:
1. **Introduction** (0:00-1:30)
   - Testing philosophy
   - Testing pyramid
   - Tools overview

2. **Unit Testing** (1:30-6:00)
   - Component testing
   - Composable testing
   - Mocking strategies

3. **Integration Testing** (6:00-11:00)
   - Component interactions
   - Form validation
   - User workflows

4. **E2E Testing** (11:00-16:00)
   - User scenarios
   - Cross-browser testing
   - Performance testing

5. **Debugging** (16:00-20:00)
   - Vue DevTools
   - Browser dev tools
   - Common issues

6. **CI/CD Integration** (20:00-21:30)
   - Automated testing
   - Coverage reports
   - Quality gates

#### Code Examples:
```typescript
// tests/unit/components/NuiButton.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('NuiButton', () => {
  it('renders correctly with default props', () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })

    expect(wrapper.text()).toBe('Click me')
    expect(wrapper.classes()).toContain('nui-button')
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })

    await wrapper.find('button').trigger('click')

    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('disables button when disabled prop is true', () => {
    const wrapper = mount(NuiButton, {
      props: {
        disabled: true
      },
      slots: {
        default: 'Disabled'
      }
    })

    expect(wrapper.find('button').attributes('disabled')).toBe('')
    expect(wrapper.classes()).toContain('nui-button--disabled')
  })

  it('applies variant classes correctly', () => {
    const wrapper = mount(NuiButton, {
      props: {
        variant: 'primary'
      },
      slots: {
        default: 'Primary'
      }
    })

    expect(wrapper.classes()).toContain('nui-button--primary')
  })
})
```

---

## Production Guidelines

### Recording Setup
- **Resolution:** 1920x1080 (1080p)
- **Frame Rate:** 30fps
- **Format:** MP4
- **Audio:** Clear voiceover with background music at low volume

### Visual Style
- **Color Scheme:** Consistent with framework branding
- **Typography:** Clean, readable fonts
- **Animations:** Smooth transitions between scenes
- **Code Display:** Syntax highlighting with proper contrast

### Audio Guidelines
- **Voiceover:** Clear, enthusiastic, professional
- **Background Music:** Subtle, non-distracting
- **Sound Effects:** Minimal, used for emphasis
- **Volume Levels:** Voice primary, music secondary

### Editing Standards
- **Pacing:** Appropriate for content complexity
- **Transitions:** Smooth and professional
- **Captions:** Include for accessibility
- **Chapters:** Add timestamp markers
- **Thumbnails:** Custom thumbnails for each video

### Distribution Strategy
- **YouTube:** Main channel with playlists
- **Documentation:** Embedded in docs site
- **Social Media:** Short clips for promotion
- **Newsletter:** Announce new tutorials

## Companion Resources

### Code Repositories
Each tutorial should have a companion GitHub repository with:
- Starting code (before tutorial)
- Completed code (after tutorial)
- Branch for each major step
- README with setup instructions

### Exercise Files
Provide practice exercises for viewers:
- Challenge problems
- Solution guides
- Extension activities

### Transcripts
Include full text transcripts:
- Time-coded captions
- Searchable content
- Multiple language support

### Community Engagement
- Discussion forums
- Q&A sessions
- Code review requests
- Show and tell

## Tutorial Roadmap

### Planned Series
1. **Foundation Series** (Beginner)
   - Getting Started
   - Basic Components
   - Styling & Theming
   - Forms & Validation

2. **Advanced Series** (Intermediate)
   - State Management
   - Performance Optimization
   - Testing Strategies
   - Custom Components

3. **Expert Series** (Advanced)
   - Plugin Development
   - Contributing to Framework
   - Large-Scale Applications
   - Architecture Patterns

### Release Schedule
- **Frequency:** Bi-weekly releases
- **Duration:** 15-30 minutes per video
- **Series:** 4-6 videos per series
- **Specials:** Monthly live Q&A sessions

This comprehensive guide provides the foundation for creating professional video tutorials that effectively showcase the Nuxt UI Framework's capabilities and help developers learn and adopt the framework.