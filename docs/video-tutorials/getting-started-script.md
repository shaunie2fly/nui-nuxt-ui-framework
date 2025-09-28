# Getting Started with Nuxt UI Framework - Video Script

**Video Title:** Getting Started with Nuxt UI Framework - Complete Beginner's Guide
**Duration:** 15 minutes
**Level:** Beginner

## Script

### [0:00-0:30] - Introduction

*[Upbeat background music fades in]*
*[Show title card with Nuxt UI Framework logo]*

**Host (enthusiastic):** Hey everyone! Welcome to the Nuxt UI Framework tutorial series. I'm [Your Name], and today we're going to build our first application using this amazing Vue 3 UI framework.

*[Show animated intro of UI components]*
*[Music fades to background]*

**Host:** Nuxt UI Framework is a modern, accessible, and highly customizable component library built specifically for Nuxt 3. It combines the power of Vue 3, TypeScript, and Tailwind CSS to help you build beautiful user interfaces quickly and efficiently.

### [0:30-1:00] - What We'll Build

**Host:** In this tutorial, we'll build a complete user dashboard from scratch. Here's what we'll cover:

*[Show screen recording highlighting each feature]*
- ✅ Setting up a new Nuxt project
- ✅ Installing and configuring the framework
- ✅ Building responsive layouts
- ✅ Using essential components like buttons, cards, and forms
- ✅ Implementing dark mode theming
- ✅ Adding interactive features

### [1:00-2:00] - Prerequisites

**Host:** Before we start, make sure you have:
- Node.js 18 or higher installed
- Basic knowledge of Vue.js
- A code editor like VS Code
- Terminal or command prompt access

*[Show checking Node.js version]*
*[Type in terminal: node --v]*
*[Show VS Code with Vue extension installed]*

### [2:00-3:30] - Project Setup

*[Switch to full-screen recording]*
*[Open terminal]*

**Host:** Let's create our new project. First, we'll use the Nuxt CLI to scaffold our application:

*[Type commands with explanations]*
```bash
# Create a new Nuxt project
npx nuxi@latest init nui-dashboard

# Navigate into the project
cd nui-dashboard

# Install dependencies
npm install
```

*[Show project structure in VS Code]*
**Host:** Great! Now we have a basic Nuxt project. Let's explore the structure:
- `pages/` - Our application pages
- `components/` - Custom components
- `layouts/` - Application layouts
- `assets/` - Static assets and styles

### [3:30-5:00] - Installing Nuxt UI Framework

**Host:** Now let's install the Nuxt UI Framework:

*[Back to terminal]*
```bash
# Install the framework
npm install @nuxt/ui-framework
```

*[Show package.json with new dependency]*
**Host:** Next, we need to configure the framework. Let's create our Nuxt configuration:

*[Open nuxt.config.ts]*
```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxt/ui-framework'],
  uiFramework: {
    theme: 'system',
    components: {
      autoImport: true
    }
  }
})
```

**Host:** This configuration enables the framework with system theme detection and automatic component imports.

### [5:00-6:30] - Creating Our First Component

**Host:** Let's create our first component using the framework. We'll start with a simple button:

*[Create pages/index.vue]*
```vue
<template>
  <div class="min-h-screen bg-background text-foreground">
    <NuiContainer class="py-12">
      <NuiCard>
        <template #header>
          <h1 class="text-3xl font-bold">Welcome to NUI!</h1>
          <p class="text-muted-foreground">Your first UI Framework application</p>
        </template>

        <div class="flex gap-4">
          <NuiButton @click="showMessage">
            Click me!
          </NuiButton>
          <NuiButton variant="outline">
            Secondary
          </NuiButton>
        </div>
      </NuiCard>
    </NuiContainer>
  </div>
</template>

<script setup>
const showMessage = () => {
  alert('Hello from Nuxt UI Framework!')
}
</script>
```

*[Show the running application in browser]*
**Host:** Amazing! With just a few lines of code, we have a responsive, accessible, and beautiful UI component.

### [6:30-8:00] - Adding More Components

**Host:** Let's enhance our dashboard with more components. We'll add a form and some statistics cards:

*[Update pages/index.vue]*
```vue
<template>
  <div class="min-h-screen bg-background text-foreground">
    <NuiContainer class="py-12 space-y-8">
      <!-- Header Section -->
      <NuiCard>
        <template #header>
          <h1 class="text-3xl font-bold">Dashboard</h1>
          <p class="text-muted-foreground">Welcome back, User!</p>
        </template>
      </NuiCard>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <NuiCard>
          <template #header>
            <h3 class="text-lg font-semibold">Total Users</h3>
          </template>
          <div class="text-2xl font-bold">1,234</div>
          <p class="text-sm text-green-600">+12% from last month</p>
        </NuiCard>

        <NuiCard>
          <template #header>
            <h3 class="text-lg font-semibold">Revenue</h3>
          </template>
          <div class="text-2xl font-bold">$12,345</div>
          <p class="text-sm text-green-600">+8% from last month</p>
        </NuiCard>

        <NuiCard>
          <template #header>
            <h3 class="text-lg font-semibold">Active Sessions</h3>
          </template>
          <div class="text-2xl font-bold">456</div>
          <p class="text-sm text-red-600">-3% from last month</p>
        </NuiCard>
      </div>

      <!-- Form Section -->
      <NuiCard>
        <template #header>
          <h2 class="text-xl font-semibold">Quick Actions</h2>
        </template>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <NuiInput
            v-model="formData.email"
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            required
          />

          <NuiInput
            v-model="formData.message"
            label="Message"
            type="textarea"
            placeholder="Type your message here..."
            :rows="3"
          />

          <NuiButton type="submit" :loading="loading">
            Send Message
          </NuiButton>
        </form>
      </NuiCard>
    </NuiContainer>
  </div>
</template>

<script setup>
const formData = ref({
  email: '',
  message: ''
})

const loading = ref(false)

const handleSubmit = async () => {
  loading.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))

  alert('Message sent successfully!')
  formData.value = { email: '', message: '' }
  loading.value = false
}
</script>
```

*[Show the updated dashboard with all components]*
**Host:** Look at that! We now have a complete dashboard with statistics cards and a functional form, all using accessible and responsive components.

### [8:00-9:30] - Adding Theme Support

**Host:** One of the best features of Nuxt UI Framework is its built-in theme support. Let's add a theme toggle:

*[Add theme toggle to the layout]*
```vue
<!-- layouts/default.vue -->
<template>
  <div class="min-h-screen bg-background">
    <NuiHeader class="border-b">
      <template #left>
        <h1 class="text-xl font-bold">NUI Dashboard</h1>
      </template>

      <template #right>
        <NuiThemeToggle />
      </template>
    </NuiHeader>

    <slot />
  </div>
</template>
```

*[Update app.vue to use the layout]*
```vue
<template>
  <NuxtLayout>
    <!-- Our existing content -->
  </NuxtLayout>
</template>
```

*[Demonstrate theme switching]*
**Host:** Perfect! Now users can switch between light and dark themes, and the framework automatically respects their system preferences.

### [9:30-11:00] - Responsive Design

**Host:** Let's test our responsive design by resizing the browser:

*[Show browser resizing at different breakpoints]*
- Mobile view (smallest)
- Tablet view (medium)
- Desktop view (largest)

**Host:** As you can see, all components automatically adapt to different screen sizes. The grid layout stacks on mobile, and the form elements resize appropriately.

### [11:00-12:30] - Adding Interactivity

**Host:** Let's make our dashboard more interactive by adding some real-time features:

*[Add interactive elements]*
```vue
<template>
  <!-- Add this to the existing template -->
  <NuiCard>
    <template #header>
      <h2 class="text-xl font-semibold">Recent Activity</h2>
    </template>

    <div class="space-y-3">
      <div
        v-for="activity in activities"
        :key="activity.id"
        class="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
      >
        <NuiAvatar :src="activity.avatar" :alt="activity.name" />
        <div class="flex-1">
          <p class="font-medium">{{ activity.name }}</p>
          <p class="text-sm text-muted-foreground">{{ activity.action }}</p>
        </div>
        <NuiBadge variant="secondary">
          {{ activity.time }}
        </NuiBadge>
      </div>
    </div>
  </NuiCard>
</template>

<script setup>
// Add to existing script
const activities = ref([
  {
    id: 1,
    name: 'John Doe',
    action: 'Created new project',
    time: '2 min ago',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe'
  },
  {
    id: 2,
    name: 'Jane Smith',
    action: 'Updated profile',
    time: '15 min ago',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Smith'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    action: 'Completed task',
    time: '1 hour ago',
    avatar: 'https://ui-avatars.com/api/?name=Bob+Johnson'
  }
])

// Auto-refresh activities
onMounted(() => {
  setInterval(() => {
    // Simulate new activity
    const newActivity = {
      id: Date.now(),
      name: 'System',
      action: 'Data synced',
      time: 'Just now',
      avatar: 'https://ui-avatars.com/api/?name=System&background=3b82f6&color=fff'
    }
    activities.value.unshift(newActivity)
    activities.value = activities.value.slice(0, 5)
  }, 10000)
})
</script>
```

*[Show the real-time activity feed updating]*
**Host:** Excellent! Now we have a live activity feed that updates automatically every 10 seconds.

### [12:30-13:30] - Final Touches

**Host:** Let's add some final polish to our application:

*[Add loading states and transitions]*
```vue
<template>
  <!-- Wrap content with transition -->
  <Transition name="fade" mode="out-in">
    <div key="content">
      <!-- Existing content -->
    </div>
  </Transition>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```

### [13:30-14:30] - Running and Testing

**Host:** Let's run our application and test all the features:

*[Show final application running]*
```bash
npm run dev
```

*[Demonstrate all features]*
- Theme switching
- Form submission
- Responsive design
- Real-time updates
- Accessibility features (keyboard navigation, screen reader)

### [14:30-15:00] - Conclusion & Next Steps

*[Show summary screen]*
**Host:** Congratulations! You've built your first complete application with Nuxt UI Framework. Let's recap what we've accomplished:

*[Text overlay showing key achievements]*
- ✅ Set up a Nuxt 3 project
- ✅ Installed and configured the framework
- ✅ Built a responsive dashboard
- ✅ Implemented forms and validation
- ✅ Added theme support
- ✅ Created real-time features
- ✅ Ensured accessibility

**Host:** In the next tutorial, we'll dive deeper into form validation and build a complete user registration system. Make sure to like and subscribe to catch that video!

*[Show call-to-action]*
**Host:** You can find all the code from this tutorial in the GitHub repository linked in the description below. If you have any questions, leave them in the comments section.

*[End screen with links]*
**Host:** Thanks for watching, and I'll see you in the next video!

*[Outro music fades in]*

---

## Additional Resources

### Supporting Materials
- **GitHub Repository:** [Link to repo with completed code]
- **Documentation:** [Link to official docs]
- **Component Showcase:** [Link to Storybook]

### Exercise Files
Provide viewers with:
- Starting code base
- Completed solution
- Extension challenges
- Solution guide

### Community Links
- Discord server
- GitHub discussions
- Twitter/X account
- Newsletter signup

---

## Production Notes

### Visual Elements
- Use consistent color scheme throughout
- Include smooth transitions between topics
- Highlight code changes with visual emphasis
- Show browser preview for all changes

### Audio Quality
- Use clear microphone
- Add subtle background music
- Include captions for accessibility
- Maintain consistent audio levels

### Engagement Tips
- Ask questions to encourage interaction
- Include keyboard shortcuts demonstration
- Show common mistakes and fixes
- Provide performance tips

This script provides a comprehensive guide for creating an engaging and educational video tutorial that introduces developers to the Nuxt UI Framework.