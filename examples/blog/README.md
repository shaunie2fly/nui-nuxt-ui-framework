# Blog Platform Example

A modern blog platform built with Nuxt UI Framework, featuring content management, user interactions, and SEO optimization.

## Features

### Core Blog Features
- **Article Management**: Create, edit, and publish articles
- **Content Display**: Beautiful article layouts with syntax highlighting
- **User Interactions**: Comments, likes, and social sharing
- **Category System**: Organize content by categories and tags
- **Search Functionality**: Full-text search with filtering
- **SEO Optimization**: Meta tags, structured data, and sitemaps
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Automatic theme switching

### Key Components
- **Article Cards**: Preview cards with images and metadata
- **Article Viewer**: Full article view with comments
- **Comment System**: Nested comments with moderation
- **Search Interface**: Advanced search with filters
- **Category Navigation**: Hierarchical category system
- **Author Profiles**: Author information and article lists

## Tech Stack

- **Framework**: Nuxt 3
- **UI Library**: Nuxt UI Framework
- **Content**: Markdown with frontmatter
- **Database**: Mock API with localStorage
- **Search**: Fuse.js for client-side search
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
   cd ui-framework/examples/blog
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
   Visit `http://localhost:3000` to view the blog.

## Key Features Implementation

### 1. Article List

```vue
<!-- components/ArticleList.vue -->
<template>
  <div class="space-y-6">
    <div
      v-for="article in filteredArticles"
      :key="article.id"
      class="group"
    >
      <ArticleCard :article="article" />
    </div>
  </div>
</template>
```

### 2. Article Viewer

```vue
<!-- components/ArticleViewer.vue -->
<template>
  <article class="max-w-4xl mx-auto">
    <header class="mb-8">
      <h1 class="text-4xl font-bold mb-4">{{ article.title }}</h1>
      <div class="flex items-center space-x-4 text-muted-foreground">
        <AuthorInfo :author="article.author" />
        <span>•</span>
        <time>{{ formatDate(article.publishedAt) }}</time>
        <span>•</span>
        <ReadingTime :content="article.content" />
      </div>
    </header>

    <div class="prose prose-lg dark:prose-invert max-w-none">
      <ContentRenderer :value="article.content" />
    </div>

    <ArticleActions :article="article" />
    <CommentSection :article-id="article.id" />
  </article>
</template>
```

### 3. Comment System

```vue
<!-- components/CommentSection.vue -->
<template>
  <div class="space-y-6">
    <CommentForm :article-id="articleId" @submit="addComment" />

    <div class="space-y-4">
      <CommentItem
        v-for="comment in comments"
        :key="comment.id"
        :comment="comment"
        @reply="addReply"
      />
    </div>
  </div>
</template>
```

## Project Structure

```
blog/
├── README.md
├── package.json
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components/
│   ├── ArticleCard.vue
│   ├── ArticleList.vue
│   ├── ArticleViewer.vue
│   ├── CommentSection.vue
│   ├── SearchInterface.vue
│   └── AuthorInfo.vue
├── pages/
│   ├── articles/
│   │   └── [slug].vue
│   ├── categories/
│   │   └── [category].vue
│   ├── authors/
│   │   └── [author].vue
│   └── search.vue
├── stores/
│   ├── articles.ts
│   ├── comments.ts
│   └── search.ts
└── content/
    ├── articles/
    └── authors/
```

## Configuration

### package.json

```json
{
  "name": "nui-blog-example",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "nuxt": "^3.8.0",
    "vue": "^3.3.0",
    "@nuxt/ui-framework": "latest",
    "@nuxt/content": "^2.8.0",
    "fuse.js": "^6.6.2",
    "reading-time": "^1.5.0"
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
  content: {
    markdown: {
      toc: {
        depth: 3,
        searchDepth: 3
      }
    },
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark'
      }
    }
  }
})
```

## Content Management

### Article Structure

```markdown
---
title: "Getting Started with Nuxt UI Framework"
description: "Learn how to build beautiful UIs with Nuxt UI Framework"
author: "John Doe"
publishedAt: "2024-01-15"
category: "Tutorial"
tags: ["nuxt", "vue", "ui-framework"]
coverImage: "/images/article-cover.jpg"
---

# Getting Started with Nuxt UI Framework

Nuxt UI Framework provides a comprehensive set of components for building modern web applications...

## Installation

```bash
npm install @nuxt/ui-framework
```

## Usage

```vue
<template>
  <NuiButton variant="primary">Click me</NuiButton>
</template>
```
```

### Author Profiles

```markdown
---
name: "John Doe"
bio: "Full-stack developer and UI/UX enthusiast"
avatar: "/images/authors/john-doe.jpg"
social: {
  twitter: "@johndoe",
  github: "johndoe",
  linkedin: "johndoe"
}
---
```

## Development Workflow

### 1. Creating New Articles

1. **Create markdown file:**
   ```bash
   touch content/articles/new-article.md
   ```

2. **Add frontmatter:**
   ```markdown
   ---
   title: "Article Title"
   description: "Article description"
   author: "Author Name"
   publishedAt: "2024-01-15"
   ---
   ```

3. **Write content:**
   ```markdown
   # Article Title

   Your article content here...
   ```

### 2. Adding Categories

1. **Update category store:**
   ```typescript
   // stores/categories.ts
   export const useCategoryStore = defineStore('categories', () => {
     const categories = ref([
       { id: 'tutorial', name: 'Tutorial', description: 'Step-by-step guides' },
       { id: 'news', name: 'News', description: 'Latest updates' }
     ])
   })
   ```

2. **Create category page:**
   ```vue
   <!-- pages/categories/[category].vue -->
   <template>
     <div>
       <h1>{{ category.name }}</h1>
       <ArticleList :articles="categoryArticles" />
     </div>
   </template>
   ```

## Testing

### Unit Tests

```typescript
// tests/stores/articles.test.ts
import { useArticleStore } from '@/stores/articles'

describe('Article Store', () => {
  it('filters articles by category', () => {
    const store = useArticleStore()
    const filtered = store.getArticlesByCategory('tutorial')

    expect(filtered.every(article => article.category === 'tutorial')).toBe(true)
  })

  it('searches articles', () => {
    const store = useArticleStore()
    const results = store.searchArticles('nuxt')

    expect(results.length).toBeGreaterThan(0)
  })
})
```

### E2E Tests

```typescript
// tests/e2e/article.spec.ts
import { test, expect } from '@playwright/test'

test('views article and adds comment', async ({ page }) => {
  await page.goto('/articles/getting-started')

  await expect(page.locator('h1')).toHaveText('Getting Started with Nuxt UI Framework')

  await page.fill('#comment-input', 'Great article!')
  await page.click('button:has-text("Post Comment")')

  await expect(page.locator('.comment')).toHaveText('Great article!')
})
```

## SEO Optimization

### Meta Tags

```vue
<!-- pages/articles/[slug].vue -->
<script setup lang="ts">
const route = useRoute()
const { data: article } = await useAsyncData(`article-${route.params.slug}`, () =>
  fetchArticle(route.params.slug)
)

useHead({
  title: article.value?.title,
  meta: [
    { name: 'description', content: article.value?.description },
    { property: 'og:title', content: article.value?.title },
    { property: 'og:description', content: article.value?.description },
    { property: 'og:image', content: article.value?.coverImage },
    { name: 'twitter:card', content: 'summary_large_image' }
  ]
})
</script>
```

### Sitemap Generation

```typescript
// plugins/sitemap.ts
export default defineNuxtPlugin(async () => {
  const { data: articles } = await useAsyncData('articles', () => fetchArticles())

  const sitemap = [
    { url: '/', changefreq: 'daily', priority: 1 },
    ...articles.value?.map(article => ({
      url: `/articles/${article.slug}`,
      changefreq: 'weekly',
      priority: 0.8
    })) || []
  ]

  // Generate sitemap.xml
})
```

## Performance Optimization

### 1. Image Optimization

```vue
<template>
  <NuiImg
    :src="article.coverImage"
    :alt="article.title"
    width="1200"
    height="630"
    loading="lazy"
    placeholder
    format="webp"
  />
</template>
```

### 2. Code Splitting

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  experimental: {
    componentIslands: true
  },
  build: {
    transpile: ['fuse.js']
  }
})
```

### 3. Lazy Loading

```vue
<template>
  <div v-if="loading" class="animate-pulse">
    <div class="h-48 bg-muted rounded-lg"></div>
  </div>
  <CommentSection
    v-else
    :article-id="article.id"
    v-show="showComments"
  />
</template>
```

## Deployment

### Vercel Deployment

1. **Set environment variables:**
   ```bash
   NUXT_PUBLIC_SITE_URL=https://your-blog.vercel.app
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
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: '#333',
            '[class~="lead"]': {
              fontSize: '1.25rem',
              lineHeight: '1.6'
            }
          }
        }
      }
    }
  }
}
```

### Component Styling

```vue
<template>
  <ArticleCard
    :article="article"
    :ui="{
      base: 'border-l-4 border-primary-500',
      background: 'bg-primary-50',
      rounded: 'rounded-r-lg'
    }"
  />
</template>
```

## Security Considerations

### 1. Content Security

- Sanitize user-generated content
- Implement proper input validation
- Use CSP headers
- Rate limit comment submissions

### 2. SEO Security

- Prevent duplicate content
- Implement proper canonical URLs
- Use secure headers
- Monitor for spam comments

## Troubleshooting

### Common Issues

1. **Markdown not rendering**: Check @nuxt/content configuration
2. **Images not loading**: Verify image paths and optimization
3. **Search not working**: Check Fuse.js configuration
4. **Comments not saving**: Verify localStorage permissions

### Performance Issues

1. **Slow page loads**: Implement proper caching and lazy loading
2. **Large bundle size**: Optimize dependencies and use code splitting
3. **Memory usage**: Monitor content rendering and state management

## Support

For support and questions:

- [Documentation](../../../docs/README.md)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- [Discord Community](https://discord.gg/nuxt)

## License

This example is licensed under the MIT License.