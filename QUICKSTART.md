# Nuxt UI Framework Quick Start Guide

This guide will help you quickly set up and run all the examples and demonstrations of the Nuxt UI Framework.

## Prerequisites

- Node.js 18.0 or higher
- npm 8.0 or higher
- Git

## Setup Instructions

### 1. Install Dependencies

First, install the main framework dependencies:

```bash
npm install --legacy-peer-deps
```

### 2. Build the Library

Build the UI framework library:

```bash
npm run build:lib
```

### 3. Run the Development Server (Main Playground)

Start the main development playground:

```bash
npm run dev
```

Visit `http://localhost:5173` to see the main component showcase.

---

## Running Examples

### Method 1: Automated Setup (Recommended)

Use the automated script to set up all examples:

```bash
chmod +x examples/setup-examples.sh
./examples/setup-examples.sh
```

This script will:
- Install dependencies for all examples
- Set up each example project
- Provide you with commands to run each example

### Method 2: Manual Setup

#### Dashboard Application
```bash
cd examples/dashboard
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

#### E-commerce Store
```bash
cd examples/ecommerce
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

#### Blog Platform
```bash
cd examples/blog
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

#### Portfolio Website
```bash
cd examples/portfolio
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

#### Admin Panel
```bash
cd examples/admin-panel
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

#### Social Media App
```bash
cd examples/social-media
npm install --legacy-peer-deps
npm run dev
```
Visit `http://localhost:3000`

---

## Testing

### Run All Tests
```bash
npm test
```

### Run Specific Test Types
```bash
# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Accessibility tests
npm run test:accessibility
```

---

## Documentation

### Storybook (Component Documentation)
```bash
npm run storybook
```
Visit `http://localhost:6006` to see interactive component documentation.

### Type Checking
```bash
npm run type-check
```

### Linting
```bash
npm run lint
npm run lint:style
```

---

## Available Demos

### Main Playground (`npm run dev`)
- **Location**: `playground/`
- **Features**: All components showcase, interactive demos, theme switching
- **URL**: `http://localhost:5173`

### Component Examples
- **Location**: `playground/examples/`
- **Features**: Individual component usage examples
- **Access**: Through main playground navigation

### Interactive Showcases
- **Location**: `playground/showcase/`
- **Features**: Real-world implementation patterns
- **Access**: Through main playground navigation

---

## Common Commands

### Development
```bash
npm run dev              # Start main development server
npm run build           # Build the framework
npm run build:lib       # Build library distribution
npm run preview         # Preview build
```

### Code Quality
```bash
npm run lint            # ESLint
npm run lint:style      # Stylelint
npm run type-check      # TypeScript checking
```

### Documentation
```bash
npm run storybook       # Start Storybook
npm run build-storybook # Build Storybook
```

---

## Troubleshooting

### Common Issues

1. **Dependency Conflicts**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Port Already in Use**
   ```bash
   # Kill process on port 3000
   lsof -ti:3000 | xargs kill -9

   # Or use different port
   PORT=3001 npm run dev
   ```

3. **Build Failures**
   ```bash
   npm run clean
   npm install --legacy-peer-deps
   npm run build:lib
   ```

4. **TypeScript Errors**
   ```bash
   npm run type-check
   # Fix any reported errors
   ```

### Getting Help

- Check the [Examples Documentation](examples/README.md)
- Review the [CLAUDE.md](CLAUDE.md) for development guidelines
- Visit the [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- Join the [Discord Community](https://discord.gg/nuxt)

---

## Project Structure

```
nui nuxt ui framework/
├── src/                    # Source code
│   ├── components/         # UI components
│   ├── composables/        # Vue composables
│   ├── assets/            # Styles and assets
│   └── utils/             # Utility functions
├── examples/              # Example applications
│   ├── dashboard/         # Analytics dashboard
│   ├── ecommerce/         # E-commerce store
│   ├── blog/             # Blog platform
│   ├── portfolio/        # Portfolio website
│   ├── admin-panel/      # Admin interface
│   └── social-media/     # Social media app
├── playground/            # Development playground
│   ├── components/       # Demo components
│   ├── examples/         # Usage examples
│   └── showcase/         # Feature showcases
├── tests/                # Test files
├── docs/                 # Documentation
└── dist/                 # Built library files
```

---

## Next Steps

1. **Explore Examples**: Run different examples to see real-world usage
2. **Read Documentation**: Check Storybook for component APIs
3. **Customize**: Modify examples to fit your needs
4. **Contribute**: Submit issues or pull requests

Happy coding with Nuxt UI Framework! 🚀