# Portfolio Website Example

A responsive portfolio showcase built with Nuxt UI Framework, featuring project galleries, skills展示, and contact forms.

## Features

### Core Portfolio Features
- **Project Gallery**: Showcase projects with filtering and search
- **Skills Section**: Display technical skills and expertise
- **About Section**: Personal introduction and story
- **Contact Form**: Professional contact form with validation
- **Blog Integration**: Personal blog posts and articles
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Automatic theme switching
- **SEO Optimization**: Meta tags and structured data

### Key Components
- **Project Cards**: Interactive project showcase with hover effects
- **Skill Bars**: Animated skill progression displays
- **Timeline**: Experience and education timeline
- **Testimonials**: Client recommendations and feedback
- **Contact Form**: Multi-field contact form with validation
- **Social Links**: Social media integration

## Tech Stack

- **Framework**: Nuxt 3
- **UI Library**: Nuxt UI Framework
- **Content**: Markdown with frontmatter
- **Database**: Mock API with localStorage
- **Forms**: Form validation and submission
- **Styling**: Tailwind CSS v4
- **TypeScript**: Full type safety
- **Testing**: Vitest + Playwright

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm 8.0 or higher
- Git

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/nuxt/ui-framework.git
   cd ui-framework/examples/portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit `http://localhost:3000` to view the portfolio.

## Key Features Implementation

### 1. Hero Section

```vue
<!-- components/HeroSection.vue -->
<template>
  <section class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900 dark:to-primary-800">
    <div class="container mx-auto px-4 text-center">
      <h1 class="text-5xl md:text-7xl font-bold mb-6">
        Hi, I'm <span class="text-primary">John Doe</span>
      </h1>
      <p class="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        Full-stack developer specializing in creating beautiful, functional web applications
      </p>
      <div class="flex gap-4 justify-center">
        <NuiButton size="lg" @click="scrollToProjects">View My Work</NuiButton>
        <NuiButton variant="outline" size="lg" @click="scrollToContact">Get In Touch</NuiButton>
      </div>
    </div>
  </section>
</template>
```

### 2. Project Gallery

```vue
<!-- components/ProjectGallery.vue -->
<template>
  <section id="projects" class="py-20">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl font-bold text-center mb-12">My Projects</h2>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-2 mb-8">
        <NuiButton
          v-for="category in categories"
          :key="category"
          :variant="selectedCategory === category ? 'primary' : 'outline'"
          @click="selectedCategory = category"
        >
          {{ category }}
        </NuiButton>
      </div>

      <!-- Project Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>
```

### 3. Skills Section

```vue
<!-- components/SkillsSection.vue -->
<template>
  <section class="py-20 bg-muted/50">
    <div class="container mx-auto px-4">
      <h2 class="text-4xl font-bold text-center mb-12">Skills & Expertise</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div
          v-for="skill in skills"
          :key="skill.name"
          class="space-y-2"
        >
          <div class="flex justify-between items-center">
            <span class="font-medium">{{ skill.name }}</span>
            <span class="text-sm text-muted-foreground">{{ skill.level }}%</span>
          </div>
          <div class="w-full bg-muted rounded-full h-2">
            <div
              class="bg-primary h-2 rounded-full transition-all duration-1000 ease-out"
              :style="{ width: `${skill.level}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
```

## Project Structure

```
portfolio/
├── README.md
├── package.json
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components/
│   ├── HeroSection.vue
│   ├── ProjectGallery.vue
│   ├── ProjectCard.vue
│   ├── SkillsSection.vue
│   ├── Timeline.vue
│   ├── Testimonials.vue
│   └── ContactForm.vue
├── pages/
│   ├── projects/
│   │   └── [slug].vue
│   ├── blog/
│   │   └── [slug].vue
│   └── contact.vue
├── stores/
│   ├── projects.ts
│   ├── skills.ts
│   └── testimonials.ts
└── content/
    ├── projects/
    ├── blog/
    └── testimonials/
```

## Configuration

### package.json

```json
{
  "name": "nui-portfolio-example",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "nuxt": "^3.8.0",
    "vue": "^3.3.0",
    "@nuxt/ui-framework": "latest",
    "@nuxt/content": "^2.8.0",
    "vee-validate": "^4.11.0",
    "@vee-validate/rules": "^4.11.0"
  }
}
```

### nuxt.config.ts

```typescript
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui-framework',
    '@nuxt/content'
  ],
  uiFramework: {
    theme: 'system',
    components: {
      global: true
    }
  },
  content: {
    markdown: {
      toc: {
        depth: 3
      }
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.SITE_URL || 'http://localhost:3000'
    }
  }
})
```

## Content Management

### Project Structure

```markdown
---
title: "E-commerce Platform"
description: "A full-stack e-commerce solution built with Nuxt and Node.js"
category: "Web Development"
technologies: ["Nuxt", "Node.js", "MongoDB", "Stripe"]
imageUrl: "/images/projects/ecommerce.jpg"
demoUrl: "https://demo.example.com"
githubUrl: "https://github.com/example/ecommerce"
featured: true
---

# E-commerce Platform

A comprehensive e-commerce solution featuring...

## Features

- User authentication and authorization
- Product catalog with search and filtering
- Shopping cart and checkout process
- Payment integration with Stripe
- Order management and tracking

## Technologies Used

- **Frontend**: Nuxt 3, Vue 3, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Payment**: Stripe API
```

### Testimonials

```markdown
---
name: "Sarah Johnson"
role: "CEO, Tech Startup"
avatar: "/images/testimonials/sarah.jpg"
company: "Innovate Corp"
rating: 5
---

"John is an exceptional developer who delivered our project on time and exceeded our expectations. His attention to detail and technical expertise are outstanding."
```

## Development Workflow

### 1. Adding New Projects

1. **Create project markdown file:**
   ```bash
   touch content/projects/new-project.md
   ```

2. **Add project metadata:**
   ```markdown
   ---
   title: "Project Title"
   description: "Project description"
   category: "Web Development"
   technologies: ["Vue", "Nuxt", "Tailwind"]
   ---
   ```

3. **Add project to store:**
   ```typescript
   // stores/projects.ts
   export const useProjectStore = defineStore('projects', () => {
     const projects = ref<Project[]>([])
     const loadProjects = async () => {
       // Load projects from content files
     }
   })
   ```

### 2. Adding Skills

1. **Update skills store:**
   ```typescript
   // stores/skills.ts
   export const useSkillStore = defineStore('skills', () => {
     const skills = ref<Skill[]>([
       { name: 'Vue.js', level: 90, category: 'Frontend' },
       { name: 'Nuxt.js', level: 85, category: 'Frontend' },
       { name: 'Node.js', level: 80, category: 'Backend' }
     ])
   })
   ```

2. **Animate skill bars:**
   ```typescript
   // composables/useIntersectionObserver.ts
   export const useIntersectionObserver = () => {
     const observeElement = (element: Ref<Element>, callback: () => void) => {
       const observer = new IntersectionObserver((entries) => {
         entries.forEach(entry => {
           if (entry.isIntersecting) {
             callback()
             observer.unobserve(entry.target)
           }
         })
       })

       observer.observe(element.value)
     }

     return { observeElement }
   }
   ```

## Testing

### Unit Tests

```typescript
// tests/components/ProjectCard.test.ts
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ProjectCard from '@/components/ProjectCard.vue'

describe('ProjectCard', () => {
  it('renders project information correctly', () => {
    const wrapper = mount(ProjectCard, {
      props: {
        project: mockProject
      }
    })

    expect(wrapper.find('h3').text()).toBe(mockProject.title)
    expect(wrapper.find('.project-description').text()).toBe(mockProject.description)
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(ProjectCard, {
      props: {
        project: mockProject
      }
    })

    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })
})
```

### E2E Tests

```typescript
// tests/e2e/portfolio.spec.ts
import { test, expect } from '@playwright/test'

test('portfolio loads and displays content', async ({ page }) => {
  await page.goto('/')

  // Check hero section
  await expect(page.locator('h1')).toContainText('Hi, I\'m John Doe')

  // Check projects section
  await page.click('#projects')
  await expect(page.locator('.project-card')).toBeVisible()

  // Check contact form
  await page.click('#contact')
  await expect(page.locator('form')).toBeVisible()
})
```

## SEO Optimization

### Meta Tags

```vue
<!-- pages/index.vue -->
<script setup lang="ts">
useHead({
  title: 'John Doe - Full Stack Developer',
  meta: [
    { name: 'description', content: 'Full stack developer specializing in Vue.js, Nuxt.js, and modern web technologies' },
    { property: 'og:title', content: 'John Doe - Full Stack Developer' },
    { property: 'og:description', content: 'Full stack developer specializing in Vue.js, Nuxt.js, and modern web technologies' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://johndoe.com' },
    { name: 'twitter:card', content: 'summary_large_image' }
  ],
  link: [
    { rel: 'canonical', href: 'https://johndoe.com' }
  ]
})
</script>
```

### Structured Data

```typescript
// composables/useStructuredData.ts
export const useStructuredData = () => {
  const generatePersonSchema = (person: Person) => {
    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: person.name,
      jobTitle: person.jobTitle,
      url: person.url,
      sameAs: person.socialLinks,
      knowsAbout: person.skills
    }
  }

  const generateProjectSchema = (project: Project) => {
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      url: project.url,
      creator: {
        '@type': 'Person',
        name: project.author
      }
    }
  }

  return { generatePersonSchema, generateProjectSchema }
}
```

## Performance Optimization

### 1. Image Optimization

```vue
<template>
  <NuiImg
    :src="project.imageUrl"
    :alt="project.title"
    width="600"
    height="400"
    loading="lazy"
    placeholder
    format="webp"
    class="w-full h-64 object-cover"
  />
</template>
```

### 2. Lazy Loading

```vue
<template>
  <div class="min-h-screen">
    <Suspense>
      <HeroSection />
      <template #fallback>
        <div class="animate-pulse bg-muted h-screen"></div>
      </template>
    </Suspense>

    <LazyProjectGallery />
    <LazySkillsSection />
    <LazyContactForm />
  </div>
</template>
```

### 3. Bundle Optimization

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  build: {
    transpile: ['vee-validate']
  },
  experimental: {
    componentIslands: true
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            ui: ['@nuxt/ui-framework'],
            validation: ['vee-validate']
          }
        }
      }
    }
  }
})
```

## Deployment

### Vercel Deployment

1. **Set environment variables:**
   ```bash
   SITE_URL=https://yourportfolio.vercel.app
   CONTACT_EMAIL=your@email.com
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

### Static Site Generation

```bash
# Generate static site
npm run generate

# Deploy to Netlify
npm run deploy
```

## Customization

### Theme Customization

```typescript
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          900: '#0c4a6e'
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    }
  }
}
```

### Component Styling

```vue
<template>
  <ProjectCard
    :project="project"
    :ui="{
      base: 'transform transition-all duration-300 hover:scale-105',
      background: 'bg-gradient-to-br from-primary-50 to-primary-100',
      rounded: 'rounded-xl'
    }"
  />
</template>
```

## Security Considerations

### 1. Form Security

- Validate all form inputs
- Implement CSRF protection
- Use CAPTCHA for contact forms
- Rate limit form submissions

### 2. Content Security

- Sanitize user-generated content
- Implement proper CSP headers
- Use HTTPS for all communications
- Validate all external links

## Troubleshooting

### Common Issues

1. **Images not loading**: Check image paths and optimization
2. **Contact form not working**: Verify form validation and submission
3. **Animations not playing**: Check CSS transitions and JavaScript
4. **SEO not working**: Verify meta tags and structured data

### Performance Issues

1. **Slow page loads**: Optimize images and implement lazy loading
2. **Large bundle size**: Use code splitting and tree-shaking
3. **Poor mobile performance**: Optimize for mobile devices

## Support

For support and questions:

- [Documentation](../../../docs/README.md)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- [Discord Community](https://discord.gg/nuxt)

## License

This example is licensed under the MIT License.