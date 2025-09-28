# Nuxt + Tailwind (v4) UI Standard — Application & Marketing (v1)

**Stack**: Nuxt 3, Vue 3 (Composition API + `<script setup>`), Tailwind CSS v4.1.

Purpose: a practical, copy‑pasteable standard for building consistent, fast, accessible UIs. It includes design tokens, layout rules, interaction patterns, and a focused set of reusable Vue components that mirror common **Application UI** and **Marketing** needs.

---

## 0) Philosophy & Guardrails

- **Design tokens first.** Colors, radii, spacing, shadow, typography defined as theme variables and consumed by utilities.
- **Accessible by default.** Keyboard, roles/ARIA, focus-visible rings, color‑contrast AAA where practical.
- **Composable primitives.** Small base components with slots > mega components. Headless patterns so we can swap visuals.
- **Dark mode is a first‑class citizen.** Theming via `[data-theme]` or `.dark` class, not separate stylesheets.
- **Motion with meaning.** Use subtle durations, standard easings, and respect `prefers-reduced-motion`.
- **Nuxt‑native.** File‑based routing, auto‑imports, server routes, and lazy client hydration where appropriate.

---

## 1) Project Setup (Nuxt + Tailwind v4)

**`nuxt.config.ts`**

```ts
// nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: "en", "data-theme": "light" },
    },
  },
});
```

**`assets/css/main.css`** — Tailwind v4, tokens with `@theme`.

```css
@import "tailwindcss";

/* Source any extra directories Tailwind should scan */
@source "~/components/**/*";
@source "~/pages/**/*";
@source "~/layouts/**/*";

/* Design tokens */
@theme {
  /* Colors — brand */
  --color-brand-50: oklch(96% 0.02 260);
  --color-brand-100: oklch(92% 0.04 260);
  --color-brand-200: oklch(86% 0.07 260);
  --color-brand-300: oklch(78% 0.10 260);
  --color-brand-400: oklch(69% 0.13 260);
  --color-brand-500: oklch(61% 0.15 260);
  --color-brand-600: oklch(53% 0.16 260);
  --color-brand-700: oklch(46% 0.15 260);
  --color-brand-800: oklch(39% 0.12 260);
  --color-brand-900: oklch(31% 0.09 260);

  /* Semantic aliases */
  --color-primary: var(--color-brand-600);
  --color-primary-foreground: white;
  --color-muted: oklch(98% 0 0);
  --color-muted-foreground: oklch(45% 0.02 260);
  --color-background: white;
  --color-foreground: oklch(18% 0.02 260);
  --color-border: oklch(90% 0.01 260);
  --color-ring: oklch(72% 0.13 260); /* focus */

  /* Typography */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Noto Sans", "Helvetica Neue", Arial, "Apple Color Emoji", "Segoe UI Emoji";
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;

  /* Radii */
  --radius-sm: 0.375rem; /* 6px */
  --radius-md: 0.5rem;   /* 8px */
  --radius-lg: 0.75rem;  /* 12px */
  --radius-xl: 1rem;     /* 16px */
  --radius-2xl: 1.25rem; /* 20px */

  /* Easing + durations */
  --ease-snappy: cubic-bezier(0.2, 0, 0, 1);
  --ease-fluid: cubic-bezier(0.3, 0, 0, 1);
  --duration-fast: 120ms;
  --duration: 180ms;
}

/* Dark theme */
@custom-variant theme-dark (&:where([data-theme="dark"] *));

[data-theme="dark"] {
  --color-background: oklch(14% 0.02 260);
  --color-foreground: oklch(98% 0.01 260);
  --color-muted: oklch(20% 0.02 260);
  --color-muted-foreground: oklch(70% 0.02 260);
  --color-border: oklch(28% 0.02 260);
  --color-ring: oklch(72% 0.13 260);
}

/***** Base elements *****/
@layer base {
  html { font-family: var(--font-sans); }
  body { color: var(--color-foreground); background: var(--color-background); }
  :focus-visible { outline: none; box-shadow: 0 0 0 3px var(--color-ring); border-radius: var(--radius-md); }
}

/***** Utilities *****/
@utility card {
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 1px 2px oklch(0 0 0 / 0.04), 0 1px 1px oklch(0 0 0 / 0.03);
}
```

**Theme switching helper** (optional):

```ts
// composables/useTheme.ts
export function useTheme() {
  const current = useState<'light' | 'dark'>("theme", () => "light");
  const set = (t: 'light' | 'dark') => {
    current.value = t;
    document.documentElement.setAttribute("data-theme", t);
  };
  const toggle = () => set(current.value === "light" ? "dark" : "light");
  onMounted(() => set((document.documentElement.getAttribute("data-theme") as any) || "light"));
  return { theme: current, set, toggle };
}
```

---

## 2) Class Naming & Authoring Rules

- Prefer utility classes in templates. Use `@apply` only for bridging third‑party widgets or repeat patterns ≥ 3×.
- Order utilities logically: layout → box model → typography → visuals → state (`hover:`, `focus:`) → responsive (`md:`...).
- Interactive targets: min touch size `min-h-10 min-w-10` on icons/buttons; add `aria-*`, `role`, `title` where meaningful.
- Use `ring-2 ring-[color:var(--color-ring)] ring-offset-2` for keyboard focus on clickables.
- Containers: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` baseline; marketing pages can use `max-w-5xl` for narrow reading.

---

## 3) Layout Patterns (Application Shells)

### 3.1 App Shell — Sidebar + Header

`components/app/AppShellSidebar.vue`

```vue
<template>
  <div class="min-h-screen grid grid-rows-[auto,1fr] lg:grid-cols-[18rem,1fr]">
    <!-- Top bar (mobile) -->
    <header class="lg:hidden sticky top-0 z-30 bg-background border-b border-border">
      <div class="flex items-center gap-3 px-4 h-14">
        <button @click="open = true" class="p-2 rounded-md hover:bg-muted" aria-label="Open navigation">
          <span class="i-lucide-menu size-5" aria-hidden="true" />
        </button>
        <slot name="brand"><NuxtLink to="/" class="font-semibold">Product</NuxtLink></slot>
        <div class="ms-auto"><slot name="top-actions" /></div>
      </div>
    </header>

    <!-- Sidebar -->
    <aside class="hidden lg:block border-r border-border p-4 bg-muted/40">
      <slot name="sidebar" />
    </aside>

    <!-- Content -->
    <main class="p-4 lg:p-8">
      <slot />
    </main>

    <!-- Drawer (mobile) -->
    <Teleport to="body">
      <transition name="fade">
        <div v-if="open" class="fixed inset-0 z-40" @keydown.esc="open = false">
          <div class="absolute inset-0 bg-black/40" @click="open = false" />
          <nav class="absolute inset-y-0 start-0 w-72 bg-background border-r border-border p-4 overflow-y-auto">
            <div class="flex items-center justify-between">
              <slot name="brand"><NuxtLink to="/" class="font-semibold">Product</NuxtLink></slot>
              <button class="p-2 rounded-md hover:bg-muted" @click="open = false" aria-label="Close navigation">
                <span class="i-lucide-x size-5" />
              </button>
            </div>
            <div class="mt-4"><slot name="sidebar" /></div>
          </nav>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
const open = ref(false);
</script>

<style>
.fade-enter-active,.fade-leave-active{ transition: opacity var(--duration) var(--ease-fluid) }
.fade-enter-from,.fade-leave-to{ opacity:0 }
</style>
```

### 3.2 Page Header

```vue
<!-- components/app/PageHeader.vue -->
<template>
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 mb-6">
    <div>
      <h1 class="text-xl font-semibold tracking-tight"><slot /></h1>
      <p v-if="subtitle" class="text-sm text-muted-foreground mt-1">{{ subtitle }}</p>
    </div>
    <div class="flex items-center gap-2"><slot name="actions" /></div>
  </div>
</template>
<script setup lang="ts">defineProps<{ subtitle?: string }>()</script>
```

---

## 4) Headless UI Components — Standard

**Why Headless UI?** Unstyled, accessible primitives that pair perfectly with Tailwind. We standardize names, props, and Tailwind classes so implementations stay consistent across apps.

### 4.0 Setup in Nuxt 3

- **Install:** `npm i @headlessui/vue @iconify-json/lucide` (or `@heroicons/vue`).
- **Nuxt module (optional but recommended):**

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    'nuxt-headlessui',
  ],
  headlessui: { prefix: 'Headless' } // results in <HeadlessDialog/>, etc.
})
```

- **SSR‑safe IDs (prevents hydration mismatch):**

```vue
<!-- app.vue -->
<script setup lang="ts">
import { provideHeadlessUseId } from 'nuxt-headlessui'
provideHeadlessUseId(() => useId())
</script>
```

- **Theming:** All components use our tokens (e.g. `bg-background`, `border-border`, `text-foreground`, `ring-[color:var(--color-ring)]`).

- **Focus policy:** Always include `focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2` on interactive elements.

---

### 4.1 Dialog (Modal)

**Usage:** Overlays, confirmations, forms. Keyboard‑ and screen‑reader‑friendly.

```vue
<!-- components/headless/DialogModal.vue -->
<template>
  <HeadlessTransitionRoot :show="open" as="template">
    <HeadlessDialog @close="onClose" class="relative z-50">
      <HeadlessTransitionChild as="template" enter="ease-out duration-200" enter-from="opacity-0" enter-to="opacity-100" leave="ease-in duration-150" leave-from="opacity-100" leave-to="opacity-0">
        <div class="fixed inset-0 bg-black/40" />
      </HeadlessTransitionChild>

      <div class="fixed inset-0 overflow-y-auto">
        <div class="flex min-h-full items-end sm:items-center justify-center p-4">
          <HeadlessTransitionChild as="template" enter="ease-out duration-200" enter-from="opacity-0 translate-y-2 sm:translate-y-0 sm:scale-95" enter-to="opacity-100 sm:scale-100" leave="ease-in duration-150" leave-from="opacity-100 sm:scale-100" leave-to="opacity-0 translate-y-2 sm:translate-y-0 sm:scale-95">
            <HeadlessDialogPanel class="card w-full max-w-lg p-6">
              <HeadlessDialogTitle class="text-lg font-semibold">{{ title }}</HeadlessDialogTitle>
              <div class="mt-2 text-sm text-muted-foreground"><slot name="description" /></div>
              <div class="mt-4"><slot /></div>
              <div class="mt-6 flex justify-end gap-3">
                <button class="px-4 py-2 rounded-md border border-border" @click="onClose">Cancel</button>
                <button class="px-4 py-2 rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)]" @click="$emit('confirm')">Confirm</button>
              </div>
            </HeadlessDialogPanel>
          </HeadlessTransitionChild>
        </div>
      </div>
    </HeadlessDialog>
  </HeadlessTransitionRoot>
</template>
<script setup lang="ts">
const props = defineProps<{ open:boolean; title:string }>()
const emit = defineEmits<{(e:'update:open', v:boolean):void, (e:'confirm'):void }>()
const onClose = () => emit('update:open', false)
</script>
```

**Variants:**
- **Danger modal:** replace confirm button with `bg-red-600 theme-dark:bg-red-500`.
- **Form modal:** place `<FormLayout>` inside modal body.

---

### 4.2 Drawer (Slide‑over)

**Usage:** Secondary navigation, detail panes. Built from Dialog with side animation.

```vue
<!-- components/headless/Drawer.vue -->
<template>
  <HeadlessTransitionRoot as="template" :show="open">
    <HeadlessDialog @close="onClose" class="relative z-50">
      <HeadlessTransitionChild as="template" enter="duration-200" enter-from="opacity-0" enter-to="opacity-100" leave="duration-150" leave-from="opacity-100" leave-to="opacity-0">
        <div class="fixed inset-0 bg-black/40" />
      </HeadlessTransitionChild>
      <div class="fixed inset-0 flex justify-end">
        <HeadlessTransitionChild as="template" enter="duration-200" enter-from="translate-x-full" enter-to="translate-x-0" leave="duration-150" leave-from="translate-x-0" leave-to="translate-x-full">
          <HeadlessDialogPanel class="card w-screen max-w-md p-6">
            <slot />
          </HeadlessDialogPanel>
        </HeadlessTransitionChild>
      </div>
    </HeadlessDialog>
  </HeadlessTransitionRoot>
</template>
<script setup lang="ts">
const props = defineProps<{ open:boolean }>()
const emit = defineEmits(['update:open'])
const onClose = () => emit('update:open', false)
</script>
```

---

### 4.3 Menu (Dropdown)

**Usage:** Action menus. Includes roving tabIndex, typeahead, aria roles.

```vue
<!-- components/headless/MenuDropdown.vue -->
<template>
  <HeadlessMenu as="div" class="relative inline-block text-left">
    <HeadlessMenuButton class="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 hover:bg-muted focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
      <slot name="button">Actions</slot>
    </HeadlessMenuButton>
    <HeadlessTransition enter="transition ease-out duration-100" enter-from="transform opacity-0 scale-95" enter-to="transform opacity-100 scale-100" leave="transition ease-in duration-75" leave-from="transform opacity-100 scale-100" leave-to="transform opacity-0 scale-95">
      <HeadlessMenuItems class="absolute end-0 mt-2 w-48 origin-top-right card py-1">
        <HeadlessMenuItem v-for="item in items" :key="item.key" v-slot="{ active }">
          <button @click="item.onSelect()" :class="['w-full text-left px-3 py-2 text-sm', active && 'bg-muted']">{{ item.label }}</button>
        </HeadlessMenuItem>
      </HeadlessMenuItems>
    </HeadlessTransition>
  </HeadlessMenu>
</template>
<script setup lang="ts">defineProps<{ items:{ key:string; label:string; onSelect:()=>void }[] }>()</script>
```

---

### 4.4 Listbox (Select)

```vue
<!-- components/headless/Listbox.vue -->
<template>
  <HeadlessListbox v-model="model">
    <div class="relative">
      <HeadlessListboxButton class="w-full rounded-md border border-border bg-background px-3 py-2 text-left focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
        {{ labelOf(model) }}
      </HeadlessListboxButton>
      <HeadlessTransition leave="transition ease-in duration-100" leave-from="opacity-100" leave-to="opacity-0">
        <HeadlessListboxOptions class="absolute z-20 mt-1 w-full card max-h-60 overflow-auto py-1">
          <HeadlessListboxOption v-for="opt in options" :key="keyOf(opt)" :value="opt" v-slot="{ active, selected }">
            <li :class="['px-3 py-2 cursor-pointer flex items-center justify-between', active && 'bg-muted']">
              <span>{{ labelOf(opt) }}</span>
              <span v-if="selected" class="i-lucide-check size-4" />
            </li>
          </HeadlessListboxOption>
        </HeadlessListboxOptions>
      </HeadlessTransition>
    </div>
  </HeadlessListbox>
</template>
<script setup lang="ts">
const props = defineProps<{ options:any[]; label?:(v:any)=>string; by?:(v:any)=>string; modelValue?:any }>()
const emit = defineEmits(['update:modelValue'])
const model = useVModel(props, 'modelValue', emit)
const labelOf = (v:any)=> props.label? props.label(v) : String(v)
const keyOf = (v:any)=> props.by? props.by(v) : labelOf(v)
</script>
```

---

### 4.5 Combobox (Autocomplete / Command Palette base)

```vue
<!-- components/headless/Combobox.vue -->
<template>
  <HeadlessCombobox v-model="model">
    <div class="relative">
      <HeadlessComboboxInput class="w-full rounded-md border border-border bg-background px-3 py-2 focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2" :display-value="(v:any)=>labelOf(v)" @change="query = ($event.target as HTMLInputElement).value" />
      <HeadlessTransition leave="transition ease-in duration-100" leave-from="opacity-100" leave-to="opacity-0">
        <HeadlessComboboxOptions v-if="filtered.length" class="absolute z-20 mt-1 w-full card max-h-64 overflow-auto py-1">
          <HeadlessComboboxOption v-for="opt in filtered" :key="keyOf(opt)" :value="opt" v-slot="{ active }">
            <li :class="['px-3 py-2 cursor-pointer', active && 'bg-muted']">{{ labelOf(opt) }}</li>
          </HeadlessComboboxOption>
        </HeadlessComboboxOptions>
      </HeadlessTransition>
    </div>
  </HeadlessCombobox>
</template>
<script setup lang="ts">
const props = defineProps<{ items:any[]; modelValue?:any; label?:(v:any)=>string; by?:(v:any)=>string }>()
const emit = defineEmits(['update:modelValue'])
const model = useVModel(props, 'modelValue', emit)
const query = ref('')
const labelOf = (v:any)=> props.label? props.label(v) : String(v)
const keyOf = (v:any)=> props.by? props.by(v) : labelOf(v)
const filtered = computed(()=> props.items.filter(i => labelOf(i).toLowerCase().includes(query.value.toLowerCase())))
</script>
```

**Command palette pattern:** Wrap Combobox inside `DialogModal` with `⌘K`/`Ctrl+K` shortcut.

---

### 4.6 Switch (Toggle)

```vue
<!-- components/headless/SwitchToggle.vue -->
<template>
  <HeadlessSwitch v-model="model" as="button" class="relative inline-flex h-6 w-10 items-center rounded-full transition-colors" :class="model ? 'bg-[color:var(--color-primary)]' : 'bg-border'">
    <span class="inline-block h-5 w-5 transform rounded-full bg-background shadow transition" :class="model ? 'translate-x-4' : 'translate-x-1'" />
    <span class="sr-only">Toggle</span>
  </HeadlessSwitch>
</template>
<script setup lang="ts">
const props = defineProps<{ modelValue?: boolean }>()
const emit = defineEmits(['update:modelValue'])
const model = useVModel(props, 'modelValue', emit)
</script>
```

---

### 4.7 Radio Group (Cards)

```vue
<!-- components/headless/RadioCards.vue -->
<template>
  <HeadlessRadioGroup v-model="model">
    <div class="grid gap-3 sm:grid-cols-2">
      <HeadlessRadioGroupOption v-for="opt in options" :key="opt.value" :value="opt.value" v-slot="{ checked, active }">
        <div :class="['rounded-md border p-4', checked ? 'border-[color:var(--color-primary)] ring-1 ring-[color:var(--color-primary)]' : 'border-border', active && 'bg-muted']">
          <div class="font-medium">{{ opt.label }}</div>
          <div v-if="opt.description" class="text-sm text-muted-foreground">{{ opt.description }}</div>
        </div>
      </HeadlessRadioGroupOption>
    </div>
  </HeadlessRadioGroup>
</template>
<script setup lang="ts">
const props = defineProps<{ options:{value:string; label:string; description?:string}[]; modelValue?:string }>()
const emit = defineEmits(['update:modelValue'])
const model = useVModel(props, 'modelValue', emit)
</script>
```

---

### 4.8 Tabs

```vue
<!-- components/headless/Tabs.vue -->
<template>
  <HeadlessTabGroup>
    <HeadlessTabList class="flex gap-2 border-b border-border">
      <HeadlessTab v-for="tab in tabs" :key="tab.key" v-slot="{ selected }">
        <button :class="['px-3 py-2 -mb-px border-b-2', selected ? 'border-[color:var(--color-primary)] text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground']">{{ tab.label }}</button>
      </HeadlessTab>
    </HeadlessTabList>
    <HeadlessTabPanels class="mt-4">
      <HeadlessTabPanel v-for="tab in tabs" :key="tab.key">
        <slot :name="tab.key" />
      </HeadlessTabPanel>
    </HeadlessTabPanels>
  </HeadlessTabGroup>
</template>
<script setup lang="ts">defineProps<{ tabs:{ key:string; label:string }[] }>()</script>
```

---

### 4.9 Disclosure (Accordion)

```vue
<!-- components/headless/Accordion.vue -->
<template>
  <div class="divide-y divide-border rounded-md border border-border">
    <HeadlessDisclosure v-for="(item,i) in items" :key="i" as="div" class="p-0">
      <HeadlessDisclosureButton class="w-full flex items-center justify-between px-4 py-3 hover:bg-muted focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
        <span class="font-medium">{{ item.title }}</span>
        <span class="i-lucide-chevron-down data-[open]:rotate-180 transition" />
      </HeadlessDisclosureButton>
      <HeadlessDisclosurePanel class="px-4 pb-4 text-sm text-muted-foreground">{{ item.content }}</HeadlessDisclosurePanel>
    </HeadlessDisclosure>
  </div>
</template>
<script setup lang="ts">defineProps<{ items:{ title:string; content:string }[] }>()</script>
```

---

### 4.10 Popover

```vue
<!-- components/headless/Popover.vue -->
<template>
  <HeadlessPopover class="relative">
    <HeadlessPopoverButton class="rounded-md border border-border bg-background px-3 py-2 hover:bg-muted focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
      <slot name="button">Open</slot>
    </HeadlessPopoverButton>
    <HeadlessTransition enter="transition duration-150" enter-from="opacity-0 translate-y-1" enter-to="opacity-100 translate-y-0" leave="transition duration-100" leave-from="opacity-100" leave-to="opacity-0">
      <HeadlessPopoverPanel class="absolute z-20 mt-2 w-72 card p-4">
        <slot />
      </HeadlessPopoverPanel>
    </HeadlessTransition>
  </HeadlessPopover>
</template>
```

---

### 4.11 Form Integration Rules

- Use `v-model` on Headless components (Listbox/Combobox/RadioGroup/Switch) and **mirror** values to hidden inputs when submitting a native `<form>` to the server.
- Name attributes: add `:name` and `:value` to hidden fields for SSR submits.
- Validation: pair with Vee‑Validate/Zod or our composables; show error text below control in `text-xs text-red-600 theme-dark:text-red-400`.

---

### 4.12 Motion & Transitions

- Prefer `ease-out duration-200` for enters, `ease-in duration-150` for leaves.
- Backdrops: `bg-black/40` with fade.
- Drawers: translate on X; modals: scale + fade.
- Respect `prefers-reduced-motion: reduce` by disabling `translate/scale` and only fading.

---

### 4.13 Accessibility Notes

- All components ship with ARIA roles and keyboard behavior; don’t remove their root elements.
- Always keep interactive elements keyboard reachable; never trap focus without an obvious escape.
- Provide labels: DialogTitle, aria‑labels for buttons without text, etc.

---

## 5) Form System

### 5.6 Input Groups

`components/forms/InputGroup.vue`

```vue
<template>
  <div>
    <label v-if="label" :for="id" class="block text-sm font-medium mb-1">{{ label }}</label>
    <div class="flex rounded-md shadow-sm border border-border bg-background focus-within:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
      <span v-if="$slots.leading" class="inline-flex items-center px-3 text-sm text-muted-foreground border-e border-border bg-muted select-none">
        <slot name="leading" />
      </span>
      <input
        :id="id"
        v-bind="$attrs"
        :type="type"
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        class="flex-1 min-w-0 border-0 bg-transparent px-3 py-2 focus:outline-none"
      />
      <button v-if="$slots.trailingButton" type="button" class="inline-flex items-center gap-1 px-3 py-2 text-sm border-s border-border hover:bg-muted">
        <slot name="trailingButton" />
      </button>
      <span v-else-if="$slots.trailing" class="inline-flex items-center px-3 text-sm text-muted-foreground border-s border-border bg-muted select-none">
        <slot name="trailing" />
      </span>
    </div>
    <p v-if="hint && !error" class="mt-1 text-xs text-muted-foreground">{{ hint }}</p>
    <p v-if="error" class="mt-1 text-xs text-red-600 theme-dark:text-red-400">{{ error }}</p>
  </div>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ id?:string; label?:string; hint?:string; error?:string; type?:string; modelValue?:string }>(),{ type:'text' })
defineEmits(['update:modelValue'])
</script>
```

**Patterns**
- Search bar: leading `i-lucide-search`, trailing button "Search".
- Monetary input: leading `ZAR` token, numeric `inputmode`.
- With dropdown: trailingButton slot renders a `<MenuDropdown>`.

---


### 4.1 Base Inputs

`components/ui/Input.vue`

```vue
<template>
  <div>
    <label v-if="label" :for="id" class="block text-sm font-medium mb-1">{{ label }}</label>
    <input
      :id="id"
      v-bind="$attrs"
      :class="[
        'w-full rounded-md border bg-background text-foreground',
        'border-border placeholder:text-muted-foreground/70',
        'focus-visible:outline-none focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2',
        'px-3 py-2 shadow-sm'
      ]"
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="hint" class="mt-1 text-xs text-muted-foreground">{{ hint }}</p>
    <p v-if="error" class="mt-1 text-xs text-red-600 theme-dark:text-red-400">{{ error }}</p>
  </div>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ id?: string; label?: string; hint?: string; error?: string; type?: string; modelValue?: string | number }>(), { type: 'text' })
defineEmits(['update:modelValue'])
</script>
```

`components/ui/Select.vue` (native)

```vue
<template>
  <div>
    <label v-if="label" :for="id" class="block text-sm font-medium mb-1">{{ label }}</label>
    <select :id="id" v-bind="$attrs" :value="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      class="w-full rounded-md border border-border bg-background px-3 py-2 focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2">
      <slot />
    </select>
    <p v-if="hint" class="mt-1 text-xs text-muted-foreground">{{ hint }}</p>
  </div>
</template>
<script setup lang="ts">
withDefaults(defineProps<{ id?: string; label?: string; hint?: string; modelValue?: string | number }>(), {})
defineEmits(['update:modelValue'])
</script>
```

### 4.2 Checkbox & Radio Group

`components/ui/Checkbox.vue`

```vue
<template>
  <label class="flex items-start gap-3">
    <input type="checkbox" :checked="modelValue" @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)" class="mt-1 size-4 rounded border-border text-[color:var(--color-primary)] focus-visible:ring-2 ring-[color:var(--color-ring)]" />
    <span>
      <span class="font-medium"><slot /></span>
      <span v-if="hint" class="block text-sm text-muted-foreground">{{ hint }}</span>
    </span>
  </label>
</template>
<script setup lang="ts">defineProps<{ modelValue?: boolean; hint?: string }>(); defineEmits(['update:modelValue'])</script>
```

`components/ui/RadioGroup.vue`

```vue
<template>
  <fieldset :aria-label="label">
    <legend v-if="label" class="mb-2 text-sm font-medium">{{ label }}</legend>
    <div class="grid gap-2">
      <label v-for="opt in options" :key="opt.value" class="flex items-center gap-3 rounded-md border border-border p-3 hover:bg-muted/60 cursor-pointer">
        <input type="radio" :name="name" :value="opt.value" :checked="modelValue===opt.value" @change="$emit('update:modelValue', opt.value)" class="size-4 text-[color:var(--color-primary)] focus-visible:ring-2 ring-[color:var(--color-ring)]"/>
        <div>
          <div class="font-medium">{{ opt.label }}</div>
          <div v-if="opt.description" class="text-sm text-muted-foreground">{{ opt.description }}</div>
        </div>
      </label>
    </div>
  </fieldset>
</template>
<script setup lang="ts">
interface Opt{ value:string|number; label:string; description?:string }
withDefaults(defineProps<{ label?:string; name:string; options:Opt[]; modelValue?:string|number }>(), {})
defineEmits(['update:modelValue'])
</script>
```

### 4.3 Form Layouts (Stacked / Two‑column)

`components/forms/FormLayout.vue`

```vue
<template>
  <form @submit.prevent="onSubmit" class="grid gap-6">
    <div v-if="$slots.header"><slot name="header" /></div>
    <div :class="twoColumn ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'grid gap-6'">
      <slot />
    </div>
    <div class="flex justify-end gap-3">
      <slot name="actions">
        <button type="button" class="px-4 py-2 rounded-md border border-border">Cancel</button>
        <button type="submit" class="px-4 py-2 rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] shadow hover:opacity-95">Save</button>
      </slot>
    </div>
  </form>
</template>
<script setup lang="ts">
const props = withDefaults(defineProps<{ twoColumn?: boolean }>(), { twoColumn: false })
const emit = defineEmits<{ (e:'submit'):void }>()
const onSubmit = () => emit('submit')
</script>
```

### 4.4 Sign‑in Form

`components/forms/SignInForm.vue`

```vue
<template>
  <form @submit.prevent="emit('submit', { email, password })" class="card p-6 max-w-md mx-auto">
    <h2 class="text-lg font-semibold mb-4">Sign in</h2>
    <div class="grid gap-4">
      <Input id="email" v-model="email" label="Email" type="email" />
      <Input id="password" v-model="password" label="Password" type="password" />
    </div>
    <button type="submit" class="mt-6 w-full rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] py-2 font-medium">Continue</button>
    <p class="mt-3 text-center text-sm text-muted-foreground">
      <slot name="footer">By continuing you agree to our terms.</slot>
    </p>
  </form>
</template>
<script setup lang="ts">
const email = ref(''); const password = ref('')
const emit = defineEmits<{ (e:'submit', payload:{email:string; password:string}):void }>()
</script>
```

### 4.5 Combobox (Headless UI optional)

`components/ui/Combobox.vue`

```vue
<template>
  <div class="relative">
    <input
      v-model="query"
      :placeholder="placeholder"
      class="w-full rounded-md border border-border bg-background px-3 py-2 focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2"
      @focus="open = true"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.enter.prevent="select(activeIndex)"
    />
    <ul v-if="open" class="absolute z-20 mt-1 w-full card max-h-64 overflow-y-auto">
      <li v-for="(item,i) in filtered" :key="keyOf(item)"
          @mouseenter="activeIndex = i" @mousedown.prevent="select(i)"
          :class="['px-3 py-2 cursor-pointer', i===activeIndex ? 'bg-muted' : '']">
        <slot name="option" :item="item">{{ labelOf(item) }}</slot>
      </li>
      <li v-if="!filtered.length" class="px-3 py-2 text-sm text-muted-foreground">No results</li>
    </ul>
  </div>
</template>
<script setup lang="ts">
const props = withDefaults(defineProps<{ items:any[]; placeholder?:string; label?: (v:any)=>string; by?: (v:any)=>string }>(), {})
const emit = defineEmits<{ (e:'select', v:any):void }>()
const query = ref(''); const open = ref(false); const activeIndex = ref(-1)
const labelOf = (v:any) => props.label ? props.label(v) : String(v)
const keyOf = (v:any) => props.by ? props.by(v) : labelOf(v)
const filtered = computed(() => props.items.filter(i => labelOf(i).toLowerCase().includes(query.value.toLowerCase())))
function move(delta:number){ if(!filtered.value.length) return; activeIndex.value = (activeIndex.value + delta + filtered.value.length) % filtered.value.length }
function select(i:number){ const item = filtered.value[i]; if(!item) return; emit('select', item); open.value=false }
onClickOutside(() => open.value=false)
</script>
```

---

## 6) Navigation & Feedback

### 6.1 Breadcrumbs — Variants

We ship two variants: **inline chevrons** (default) and **bar** (full‑width, sticky under the header).

`components/nav/BreadcrumbsBar.vue`

```vue
<template>
  <div class="w-full bg-muted/50 border-b border-border">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Breadcrumb">
      <ol class="flex items-center gap-2 h-10 text-sm text-muted-foreground">
        <li v-for="(c,i) in crumbs" :key="i" class="flex items-center gap-2">
          <NuxtLink :to="c.href" class="hover:text-foreground">{{ c.label }}</NuxtLink>
          <span v-if="i < crumbs.length-1" class="i-lucide-chevron-right size-4" />
        </li>
      </ol>
    </nav>
  </div>
</template>
<script setup lang="ts">defineProps<{ crumbs:{label:string; href:string}[] }>()</script>
```

### 6.2 Sidebar Navigation (nested, collapsible)

`components/nav/NavSidebar.vue`

```vue
<template>
  <aside class="h-full w-72 bg-muted/40 border-r border-border">
    <nav class="p-3 space-y-1">
      <template v-for="item in items" :key="item.key">
        <NuxtLink v-if="item.type==='link'" :to="item.to" :class="linkClass(item)">
          <span v-if="item.icon" :class="item.icon" class="size-4"/>
          <span class="truncate">{{ item.label }}</span>
          <span v-if="item.badge" class="ms-auto text-xs rounded-full px-2 py-0.5 bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)]">{{ item.badge }}</span>
        </NuxtLink>
        <HeadlessDisclosure v-else as="div" class="group">
          <HeadlessDisclosureButton :class="linkClass(item)">
            <span v-if="item.icon" :class="item.icon" class="size-4"/>
            <span class="truncate">{{ item.label }}</span>
            <span class="ms-auto i-lucide-chevron-down transition group-data-[headlessui-state=open]:rotate-180" />
          </HeadlessDisclosureButton>
          <HeadlessDisclosurePanel>
            <div class="ms-6 mt-1 space-y-1">
              <NuxtLink v-for="child in item.children" :key="child.key" :to="child.to" :class="linkClass(child, true)">{{ child.label }}</NuxtLink>
            </div>
          </HeadlessDisclosurePanel>
        </HeadlessDisclosure>
      </template>
    </nav>
  </aside>
</template>
<script setup lang="ts">
import { useRoute } from '#imports'
const route = useRoute()
const props = defineProps<{ items: any[] }>()
function linkClass(it:any, child=false){
  const active = !!(it.to && route.path.startsWith(String(it.to)))
  return [
    'flex items-center gap-2 rounded-md px-3 py-2 text-sm',
    child ? 'ms-2' : '',
    active ? 'bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)]' : 'hover:bg-muted'
  ]
}
</script>
```

**Item shape**
```ts
// type: 'link' | 'group'
{ key:string; type:'link'; label:string; to:string; icon?:string; badge?:string }
{ key:string; type:'group'; label:string; icon?:string; children: Array<{ key:string; label:string; to:string }> }
```

### 6.3 Progress Bar

(See `components/feedback/ProgressBar.vue` above.)

### 6.4 Headings (Page & Section)

`components/structure/SectionHeading.vue`

```vue
<template>
  <div class="flex items-start justify-between gap-4 border-b border-border pb-3">
    <div>
      <p v-if="eyebrow" class="text-xs uppercase tracking-wide text-muted-foreground">{{ eyebrow }}</p>
      <h2 class="text-lg font-semibold tracking-tight"><slot /></h2>
      <p v-if="sub" class="text-sm text-muted-foreground mt-1">{{ sub }}</p>
    </div>
    <div class="flex items-center gap-2"><slot name="actions" /></div>
  </div>
</template>
<script setup lang="ts">defineProps<{ eyebrow?:string; sub?:string }>()</script>
```

`components/structure/PageHeadingMeta.vue`

```vue
<template>
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
    <div>
      <h1 class="text-xl font-semibold tracking-tight flex items-center gap-3">
        <slot />
        <span v-if="status" class="text-xs px-2 py-0.5 rounded-full border border-border text-muted-foreground">{{ status }}</span>
      </h1>
      <div v-if="meta?.length" class="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span v-for="m in meta" :key="m.label"><span class="font-medium text-foreground">{{ m.label }}:</span> {{ m.value }}</span>
      </div>
    </div>
    <div class="flex items-center gap-2"><slot name="actions" /></div>
  </div>
</template>
<script setup lang="ts">defineProps<{ status?:string; meta?:{label:string; value:string}[] }>()</script>
```

### 6.5 Empty States

`components/feedback/EmptyState.vue`

```vue
<template>
  <div class="card p-8 text-center">
    <div class="mx-auto size-12 rounded-full bg-muted flex items-center justify-center">
      <slot name="icon"><span class="i-lucide-box size-6 text-muted-foreground"/></slot>
    </div>
    <h3 class="mt-4 text-base font-semibold"><slot name="title">Nothing here yet</slot></h3>
    <p class="mt-1 text-sm text-muted-foreground"><slot name="description">Create your first item to get started.</slot></p>
    <div class="mt-6 flex items-center justify-center gap-3">
      <slot name="actions">
        <button class="rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] px-4 py-2">New item</button>
        <button class="rounded-md border border-border px-4 py-2">Learn more</button>
      </slot>
    </div>
  </div>
</template>
```

---


### 5.1 Breadcrumbs

```vue
<!-- components/nav/Breadcrumbs.vue -->
<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex items-center gap-2 text-sm text-muted-foreground">
      <li v-for="(c,i) in crumbs" :key="i" class="flex items-center gap-2">
        <NuxtLink :to="c.href" class="hover:text-foreground">{{ c.label }}</NuxtLink>
        <span v-if="i < crumbs.length-1" class="text-border">/</span>
      </li>
    </ol>
  </nav>
</template>
<script setup lang="ts">defineProps<{ crumbs: { label:string; href:string }[] }>()</script>
```

### 5.2 Progress Bar

```vue
<!-- components/feedback/ProgressBar.vue -->
<template>
  <div class="h-2 w-full rounded-full bg-muted" role="progressbar" :aria-valuenow="value" aria-valuemin="0" aria-valuemax="100">
    <div class="h-full rounded-full bg-[color:var(--color-primary)] transition-[width] duration-200" :style="{ width: `${value}%` }" />
  </div>
</template>
<script setup lang="ts">withDefaults(defineProps<{ value:number }>(), { value: 0 })</script>
```

### 5.3 Command Palette (⌘K / Ctrl+K)

`components/nav/CommandPalette.vue`

```vue
<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-8" @keydown.esc="close">
      <div class="absolute inset-0 bg-black/40" @click="close"/>
      <div class="relative z-10 w-full max-w-xl card">
        <div class="p-2 border-b border-border flex items-center gap-2">
          <span class="i-lucide-search ms-2"/>
          <input v-model="q" placeholder="Search actions…" class="w-full bg-transparent py-2 outline-none" />
          <kbd class="text-xs text-muted-foreground px-2 py-1 border border-border rounded">⌘K</kbd>
        </div>
        <ul class="max-h-80 overflow-y-auto py-2">
          <li v-for="(a,i) in results" :key="a.id"
              @mousedown.prevent="run(a)"
              class="px-3 py-2 cursor-pointer hover:bg-muted flex items-center gap-2">
            <span :class="a.icon" class="size-4"/>
            <div>
              <div class="text-sm font-medium">{{ a.label }}</div>
              <div class="text-xs text-muted-foreground">{{ a.group }}</div>
            </div>
          </li>
          <li v-if="!results.length" class="px-3 py-4 text-sm text-muted-foreground">No commands</li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>
<script setup lang="ts">
const props = defineProps<{ actions: { id:string; label:string; group?:string; icon?:string; run:()=>void }[] }>()
const open = useState("cmdk-open", () => false)
const q = ref('')
const results = computed(() => props.actions.filter(a => a.label.toLowerCase().includes(q.value.toLowerCase())))
function run(a:any){ a.run(); close() }
function close(){ open.value=false }
if(process.client){ window.addEventListener('keydown', (e) => { if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); open.value = !open.value } }) }
</script>
```

---

## 7) Data Display

### 7.0 Stacked Lists

`components/data/StackedList.vue`

```vue
<template>
  <ul class="divide-y divide-border">
    <li v-for="item in items" :key="keyOf(item)" class="py-4 flex items-start gap-4">
      <slot name="avatar" :item="item">
        <div class="size-10 rounded-full bg-muted flex items-center justify-center text-sm font-medium">{{ initials(item) }}</div>
      </slot>
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <h3 class="font-medium truncate">{{ titleOf(item) }}</h3>
          <span v-if="metaOf(item)" class="text-xs text-muted-foreground truncate">{{ metaOf(item) }}</span>
        </div>
        <p v-if="descOf(item)" class="mt-1 text-sm text-muted-foreground line-clamp-2">{{ descOf(item) }}</p>
      </div>
      <div class="ms-auto shrink-0 flex items-center gap-2">
        <slot name="actions" :item="item">
          <button class="px-2 py-1 text-sm rounded-md border border-border hover:bg-muted">View</button>
        </slot>
      </div>
    </li>
  </ul>
</template>
<script setup lang="ts">
const props = defineProps<{ items:any[]; title?:(v:any)=>string; meta?:(v:any)=>string; desc?:(v:any)=>string }>()
const titleOf = (v:any)=> props.title? props.title(v) : String(v?.title ?? v?.name ?? v)
const metaOf = (v:any)=> props.meta? props.meta(v) : v?.meta
const descOf = (v:any)=> props.desc? props.desc(v) : v?.description
const keyOf = (v:any)=> String(v?.id ?? titleOf(v))
function initials(v:any){ const t = titleOf(v); return t.split(' ').map((s:string)=>s[0]).slice(0,2).join('').toUpperCase() }
</script>
```

### 7.1 Tables — Toolbar & Pagination

`components/data/TableToolbar.vue`

```vue
<template>
  <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
    <div class="flex items-center gap-2">
      <slot name="filters" />
    </div>
    <div class="ms-auto flex items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>
```

`components/data/TablePagination.vue`

```vue
<template>
  <nav class="mt-4 flex items-center justify-between text-sm" aria-label="Pagination">
    <button :disabled="page<=1" @click="$emit('update:page', page-1)" class="px-3 py-1.5 rounded-md border border-border disabled:opacity-50">Previous</button>
    <div class="text-muted-foreground">Page {{ page }} of {{ pages }}</div>
    <button :disabled="page>=pages" @click="$emit('update:page', page+1)" class="px-3 py-1.5 rounded-md border border-border disabled:opacity-50">Next</button>
  </nav>
</template>
<script setup lang="ts">withDefaults(defineProps<{ page:number; pages:number }>(), { page:1, pages:1 })</script>
```

**Table patterns**
- Density: add `text-xs` rows + `py-1.5`.
- Stripes: `tbody tr:nth-child(even) { @apply bg-muted/40; }`.
- Responsive: swap table for stacked `dl` on small screens using `hidden md:table` + `md:hidden` `dl`.

---


### 6.1 Tables (sortable, sticky header)

`components/data/Table.vue`

```vue
<template>
  <div class="overflow-x-auto">
    <table class="w-full border-collapse text-sm">
      <thead class="sticky top-0 bg-muted/70 backdrop-blur supports-[backdrop-filter]:bg-muted/50">
        <tr>
          <th v-for="(h,i) in headers" :key="i" class="text-start font-semibold text-muted-foreground px-3 py-2 border-b border-border">
            <button v-if="h.sortable" class="inline-flex items-center gap-1 hover:text-foreground" @click="$emit('sort', h.key)">
              {{ h.label }} <span aria-hidden="true" class="i-lucide-arrow-up-down size-4" />
            </button>
            <span v-else>{{ h.label }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="rowKey(row)" class="border-b border-border hover:bg-muted/40">
          <td v-for="h in headers" :key="h.key" class="px-3 py-2 align-top">
            <slot :name="`cell:${h.key}`" :row="row">{{ row[h.key] }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup lang="ts">
interface Header { key:string; label:string; sortable?:boolean }
const props = defineProps<{ headers:Header[]; rows:any[]; rowKey?:(r:any)=>string }>()
const rowKey = (r:any) => props.rowKey ? props.rowKey(r) : String(r.id ?? JSON.stringify(r))
</script>
```

### 6.2 Grid Lists (cards)

```vue
<!-- components/data/GridList.vue -->
<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="item in items" :key="keyOf(item)" class="card p-4">
      <slot :item="item" />
    </li>
  </ul>
</template>
<script setup lang="ts">
const props = defineProps<{ items:any[]; by?:(v:any)=>string }>()
const keyOf = (v:any) => props.by ? props.by(v) : String(v.id ?? JSON.stringify(v))
</script>
```

### 6.3 Calendar (month view)

`components/data/CalendarMonth.vue`

```vue
<template>
  <div class="card p-4">
    <div class="flex items-center justify-between mb-3">
      <button class="p-2 rounded hover:bg-muted" @click="prev" aria-label="Previous month">‹</button>
      <h3 class="font-semibold">{{ format(current, 'MMMM yyyy') }}</h3>
      <button class="p-2 rounded hover:bg-muted" @click="next" aria-label="Next month">›</button>
    </div>
    <div class="grid grid-cols-7 text-xs text-muted-foreground mb-1">
      <div v-for="d in weekdays" :key="d" class="px-2 py-1">{{ d }}</div>
    </div>
    <div class="grid grid-cols-7 gap-px bg-border rounded-md overflow-hidden">
      <div v-for="day in days" :key="day.key" :class="['min-h-20 bg-background p-2', day.isToday ? 'outline outline-1 outline-[color:var(--color-primary)]' : '']">
        <div class="text-xs font-medium" :class="day.inMonth ? '' : 'text-muted-foreground'">{{ day.date.getDate() }}</div>
        <div class="mt-1 space-y-1">
          <slot name="event" :date="day.date" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const today = new Date()
const current = ref(new Date())
const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const startOfMonth = (d:Date)=> new Date(d.getFullYear(), d.getMonth(), 1)
const endOfMonth   = (d:Date)=> new Date(d.getFullYear(), d.getMonth()+1, 0)
const startOfGrid  = (d:Date)=> { const s = startOfMonth(d); return new Date(s.getFullYear(), s.getMonth(), s.getDate()-s.getDay()) }
const next = ()=> current.value = new Date(current.value.getFullYear(), current.value.getMonth()+1, 1)
const prev = ()=> current.value = new Date(current.value.getFullYear(), current.value.getMonth()-1, 1)
const days = computed(()=>{
  const start = startOfGrid(current.value)
  return Array.from({length:42},(_,i)=>{
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate()+i)
    const inMonth = date.getMonth()===current.value.getMonth()
    const isToday = date.toDateString()===today.toDateString()
    return { key: date.toISOString().slice(0,10), date, inMonth, isToday }
  })
})
function format(d:Date, fmt:string){ return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }) }
</script>
```

---

## 8) Marketing UI Blocks

> Use same tokens and spacing so marketing and app UI feel like one system.

### 7.1 Hero Section

```vue
<!-- components/marketing/Hero.vue -->
<template>
  <section class="relative isolate overflow-hidden">
    <div class="pt-20 pb-16 sm:pt-28 sm:pb-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">
            <slot name="title">Build faster. Ship better.</slot>
          </h1>
          <p class="mt-6 text-lg text-muted-foreground">
            <slot name="subtitle">A concise subheading that sells the benefit.</slot>
          </p>
          <div class="mt-8 flex items-center justify-center gap-4">
            <NuxtLink to="#get-started" class="rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] px-5 py-3 font-medium">Get started</NuxtLink>
            <NuxtLink to="#docs" class="rounded-md border border-border px-5 py-3">View docs</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
```

### 7.2 Pricing Grid (2–3 tiers)

```vue
<!-- components/marketing/PricingGrid.vue -->
<template>
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div class="grid gap-6 md:grid-cols-3">
      <article v-for="plan in plans" :key="plan.name" class="card p-6">
        <h3 class="text-lg font-semibold">{{ plan.name }}</h3>
        <p class="mt-1 text-sm text-muted-foreground">{{ plan.description }}</p>
        <div class="mt-4 text-4xl font-bold">{{ plan.price }}<span class="text-sm font-normal text-muted-foreground">/mo</span></div>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="f in plan.features" :key="f" class="flex items-start gap-2"><span class="i-lucide-check text-[color:var(--color-primary)] mt-1"/>{{ f }}</li>
        </ul>
        <NuxtLink :to="plan.ctaHref" class="mt-6 inline-flex justify-center rounded-md bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] px-4 py-2">{{ plan.ctaLabel || 'Choose' }}</NuxtLink>
      </article>
    </div>
  </section>
</template>
<script setup lang="ts">defineProps<{ plans:{name:string; description:string; price:string; features:string[]; ctaHref:string; ctaLabel?:string}[] }>()</script>
```

---

## 9) Patterns & Recipes

- **Empty states**: use `card p-8 text-center`, emoji/icon, one primary action.
- **Skeletons**: `animate-pulse` with `bg-muted` blocks; prefer small shimmer not heavy loaders.
- **Modals**: Teleport to body, backdrop `bg-black/40`, max‑width tokens, lock scroll on open.
- **Drawers**: slide from side for mobile nav or filters. Reuse modal primitives.
- **Toasts**: one container `fixed bottom-4 end-4 space-y-2` with items `card px-4 py-3 shadow-lg`.
- **Responsive images**: `aspect-[16/9] overflow-hidden rounded-xl` + `object-cover`.
- **Safe areas**: `pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]` for full‑screen layouts.

---

## 10) Accessibility Checklist (ship‑blockers)

- Keyboard navigation: all interactive elements reachable and operable with keyboard.
- Focus visible: obvious ring on focused elements.
- Color contrast: text ≥ 4.5:1 (use tokens), do not use pure #999 on white for body copy.
- ARIA usage: only to supplement semantics; never to replace native controls without headless patterns.
- Motion: wrap significant animations with `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 11) Utilities Cheat‑Sheet

- **Buttons**: `px-4 py-2 rounded-md font-medium shadow-sm hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed`
- **Input ring**: `focus-visible:ring-2 ring-[color:var(--color-ring)] ring-offset-2`
- **Card**: `card p-4` (registered utility)
- **Muting**: `text-muted-foreground`, `bg-muted` via tokens
- **Divider**: `border-t border-border`

---

## 12) Example Pages

- **Settings**: AppShellSidebar + PageHeader + FormLayout (two‑column). Sections separated by `border-b border-border pb-6`.
- **List page**: PageHeader actions (Create), Table with sticky header + pagination.
- **Calendar page**: PageHeader filters (Combobox), CalendarMonth with slot for events.
- **Auth**: Centered SignInForm with logo and language switch.

---

## 13) How We Review PRs (UI)

- Uses tokens/utilities from this spec; no ad‑hoc colors/spacings.
- Accessible: keyboard and screen reader checks done.
- Screenshot or short Loom of interaction paths.
- Dark mode of the same screen is included.
- No layout shift scores > 0.1 CLS during common interactions.

---

## 14) Next Up (optional extensions)

- Add `@headlessui/vue` for menus, dialogs, transitions if you prefer library primitives.
- Integrate an icon set (Lucide) via unplugin‑icons for `i-lucide-*` utility usage.
- Add Storybook with per‑token themes to document variants.
- Build a Nuxt layer distributing these components across projects.

---

### File Tree (suggested)

```
components/
  app/
    AppShellSidebar.vue
    PageHeader.vue
  data/
    Table.vue
    GridList.vue
    CalendarMonth.vue
  feedback/
    ProgressBar.vue
  forms/
    FormLayout.vue
    SignInForm.vue
  nav/
    Breadcrumbs.vue
    CommandPalette.vue
  ui/
    Input.vue
    Select.vue
    Checkbox.vue
    RadioGroup.vue
    Combobox.vue
composables/
  useTheme.ts
assets/css/main.css
```

---

**This document is versioned. Keep real‑world snags and improvements flowing back into tokens and primitives, not individual screens.**

