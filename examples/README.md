# Nuxt UI Framework Examples

This directory contains comprehensive example projects demonstrating real-world applications built with Nuxt UI Framework.

## Available Examples

### 1. Dashboard Application (`/dashboard`)
A modern analytics dashboard with data visualization, charts, and real-time metrics.
- **Features**: Charts, statistics cards, user management, settings
- **Tech Stack**: Nuxt 3, Vue 3, Chart.js, Nuxt UI Framework
- **Use Case**: SaaS applications, admin interfaces, analytics platforms

### 2. E-commerce Store (`/ecommerce`)
A complete e-commerce solution with product catalog, shopping cart, and checkout.
- **Features**: Product listings, cart system, checkout flow, user accounts
- **Tech Stack**: Nuxt 3, Vue 3, Stripe integration, Nuxt UI Framework
- **Use Case**: Online stores, marketplaces, product catalogs

### 3. Blog Platform (`/blog`)
A modern blog platform with content management and user interactions.
- **Features**: Article listing, content display, comments, categories
- **Tech Stack**: Nuxt 3, Vue 3, Markdown, Nuxt UI Framework
- **Use Case**: Content sites, blogs, documentation platforms

### 4. Portfolio Website (`/portfolio`)
A responsive portfolio showcase with project galleries and contact forms.
- **Features**: Project gallery, skills showcase, contact form, blog integration
- **Tech Stack**: Nuxt 3, Vue 3, Nuxt UI Framework
- **Use Case**: Personal websites, agency sites, freelancer portfolios

### 5. Admin Panel (`/admin-panel`)
A comprehensive admin interface with user management and data tables.
- **Features**: User management, data tables, permissions, activity logs
- **Tech Stack**: Nuxt 3, Vue 3, Nuxt UI Framework
- **Use Case**: Admin interfaces, management systems, CRM

### 6. Social Media App (`/social-media`)
A social media application with posts, comments, and user profiles.
- **Features**: Feed, posts, comments, user profiles, notifications
- **Tech Stack**: Nuxt 3, Vue 3, Nuxt UI Framework
- **Use Case**: Social platforms, community sites, forums

## Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm 8.0 or higher
- Git

### Running an Example

1. **Navigate to the example directory:**
   ```bash
   cd examples/dashboard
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
   Visit `http://localhost:3000` to view the example.

## Project Structure

Each example follows a consistent structure:

```
example-name/
├── README.md              # Example-specific documentation
├── package.json           # Dependencies and scripts
├── nuxt.config.ts         # Nuxt configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── public/                # Static assets
├── components/            # Example-specific components
├── pages/                 # Application pages
├── layouts/               # Application layouts
├── composables/           # Example composables
├── assets/                # Example assets
└── README.md              # Setup and usage instructions
```

## Common Features

All examples include:

- **Responsive Design**: Mobile-first responsive layouts
- **Dark Mode**: Automatic theme switching
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance**: Optimized for speed and SEO
- **TypeScript**: Full type safety
- **Testing**: Unit and integration tests
- **Documentation**: Comprehensive guides and API docs

## Customization

Each example is designed to be easily customizable:

1. **Theme Customization**: Modify `tailwind.config.ts` to change colors, fonts, and spacing
2. **Component Variants**: Use the `ui` prop for deep styling customization
3. **Layout Changes**: Modify layouts in the `layouts/` directory
4. **Feature Addition**: Extend functionality with new components and pages

## Deployment

Each example can be deployed to various platforms:

- **Vercel**: Automatic deployment from GitHub
- **Netlify**: Static site hosting
- **AWS S3**: Cloud storage hosting
- **Docker**: Containerized deployment

See individual example README files for specific deployment instructions.

## Contributing

To contribute to these examples:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Support

For support and questions:

- [Documentation](../../docs/README.md)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- [Discord Community](https://discord.gg/nuxt)

## License

All examples are licensed under the MIT License.