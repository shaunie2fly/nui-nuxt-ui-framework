# E-commerce Store Example

A complete e-commerce solution built with Nuxt UI Framework, featuring product catalog, shopping cart, checkout flow, and user management.

## Features

### Core E-commerce
- **Product Catalog**: Browse and search products with filters
- **Shopping Cart**: Add/remove items with real-time updates
- **Checkout Flow**: Multi-step checkout with payment integration
- **User Accounts**: Registration, login, and profile management
- **Order Management**: View order history and track shipments
- **Responsive Design**: Mobile-first responsive layout
- **Dark Mode**: Automatic theme switching

### Key Components
- **Product Grid**: Dynamic product listing with filters
- **Product Details**: Detailed product information with images
- **Shopping Cart**: Cart management with quantity controls
- **Checkout Form**: Multi-step checkout with validation
- **User Authentication**: Login and registration forms
- **Order Tracking**: Real-time order status updates

## Tech Stack

- **Framework**: Nuxt 3
- **UI Library**: Nuxt UI Framework
- **State Management**: Pinia
- **Payment**: Stripe integration
- **Database**: Mock API with localStorage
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
   cd ui-framework/examples/ecommerce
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
   Visit `http://localhost:3000` to view the store.

## Key Features Implementation

### 1. Product Grid

```vue
<!-- components/ProductGrid.vue -->
<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    <ProductCard
      v-for="product in filteredProducts"
      :key="product.id"
      :product="product"
      @add-to-cart="addToCart"
    />
  </div>
</template>
```

### 2. Shopping Cart

```vue
<!-- components/ShoppingCart.vue -->
<template>
  <div class="space-y-4">
    <div
      v-for="item in cartItems"
      :key="item.id"
      class="flex items-center space-x-4 p-4 border rounded-lg"
    >
      <NuiImg :src="item.image" :alt="item.name" class="h-16 w-16 object-cover" />
      <div class="flex-1">
        <h3 class="font-semibold">{{ item.name }}</h3>
        <p class="text-muted-foreground">{{ formatCurrency(item.price) }}</p>
      </div>
      <div class="flex items-center space-x-2">
        <NuiButton size="sm" @click="updateQuantity(item.id, item.quantity - 1)">-</NuiButton>
        <span>{{ item.quantity }}</span>
        <NuiButton size="sm" @click="updateQuantity(item.id, item.quantity + 1)">+</NuiButton>
      </div>
      <NuiButton variant="ghost" size="sm" @click="removeFromCart(item.id)">
        <NuiIcon name="i-lucide-trash-2" />
      </NuiButton>
    </div>
  </div>
</template>
```

### 3. Checkout Flow

```vue
<!-- components/CheckoutForm.vue -->
<template>
  <div class="max-w-2xl mx-auto space-y-6">
    <div class="flex justify-between items-center mb-8">
      <div
        v-for="(step, index) in steps"
        :key="step.id"
        :class="[
          'flex items-center',
          currentStep >= index ? 'text-primary' : 'text-muted-foreground'
        ]"
      >
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
            currentStep >= index ? 'bg-primary text-primary-foreground' : 'bg-muted'
          ]"
        >
          {{ index + 1 }}
        </div>
        <span class="ml-2">{{ step.title }}</span>
      </div>
    </div>

    <component :is="currentStepComponent" @next="nextStep" @back="previousStep" />
  </div>
</template>
```

## Project Structure

```
ecommerce/
├── README.md
├── package.json
├── nuxt.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components/
│   ├── ProductCard.vue
│   ├── ProductGrid.vue
│   ├── ShoppingCart.vue
│   ├── CheckoutForm.vue
│   └── UserAuth.vue
├── pages/
│   ├── products/
│   │   └── [id].vue
│   ├── cart.vue
│   ├── checkout.vue
│   └── account.vue
├── stores/
│   ├── cart.ts
│   ├── user.ts
│   └── products.ts
└── types/
    └── ecommerce.ts
```

## Configuration

### package.json

```json
{
  "name": "nui-ecommerce-example",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "nuxt": "^3.8.0",
    "vue": "^3.3.0",
    "@nuxt/ui-framework": "latest",
    "pinia": "^2.1.0",
    "@stripe/stripe-js": "^2.0.0",
    "vue-stripe-js": "^1.0.0"
  }
}
```

## Development Workflow

### 1. Adding New Products

1. **Update product store:**
   ```typescript
   // stores/products.ts
   export const useProductStore = defineStore('products', () => {
     const products = ref<Product[]>([
       // Add new products here
     ])
   })
   ```

2. **Create product components:**
   ```vue
   <!-- components/ProductCard.vue -->
   <template>
     <NuiCard class="overflow-hidden">
       <NuiImg :src="product.image" :alt="product.name" class="h-48 w-full object-cover" />
       <div class="p-4">
         <h3 class="font-semibold">{{ product.name }}</h3>
         <p class="text-primary font-bold">{{ formatCurrency(product.price) }}</p>
         <NuiButton class="w-full mt-2" @click="$emit('add-to-cart', product)">
           Add to Cart
         </NuiButton>
       </div>
     </NuiCard>
   </template>
   ```

### 2. Adding Payment Methods

1. **Configure Stripe:**
   ```typescript
   // composables/useStripe.ts
   export const useStripe = () => {
     const stripe = ref(null)
     const elements = ref(null)

     const initializeStripe = async (publishableKey) => {
       stripe.value = await loadStripe(publishableKey)
     }

     return { stripe, elements, initializeStripe }
   }
   ```

2. **Create payment form:**
   ```vue
   <!-- components/PaymentForm.vue -->
   <template>
     <form @submit.prevent="handleSubmit">
       <div id="card-element" class="p-4 border rounded-lg"></div>
       <NuiButton type="submit" :disabled="processing" class="w-full mt-4">
         Pay {{ formatCurrency(amount) }}
       </NuiButton>
     </form>
   </template>
   ```

## Testing

### Unit Tests

```typescript
// tests/stores/cart.test.ts
import { useCartStore } from '@/stores/cart'

describe('Cart Store', () => {
  it('adds items to cart', () => {
    const cart = useCartStore()
    cart.addItem(mockProduct)

    expect(cart.items).toHaveLength(1)
    expect(cart.items[0].quantity).toBe(1)
  })

  it('calculates total correctly', () => {
    const cart = useCartStore()
    cart.addItem(mockProduct)

    expect(cart.total).toBe(mockProduct.price)
  })
})
```

### E2E Tests

```typescript
// tests/e2e/checkout.spec.ts
import { test, expect } from '@playwright/test'

test('completes checkout flow', async ({ page }) => {
  await page.goto('/products/1')
  await page.click('button:has-text("Add to Cart")')
  await page.click('button:has-text("Checkout")')

  // Fill shipping information
  await page.fill('#email', 'test@example.com')
  await page.fill('#name', 'John Doe')
  await page.fill('#address', '123 Main St')

  // Complete checkout
  await page.click('button:has-text("Complete Order")')

  await expect(page.locator('text=Order confirmed')).toBeVisible()
})
```

## Deployment

### Vercel Deployment

1. **Set environment variables:**
   ```bash
   STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   ```

2. **Deploy to Vercel:**
   ```bash
   vercel --prod
   ```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "preview"]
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
          50: '#fef3c7',
          500: '#f59e0b',
          900: '#78350f'
        }
      }
    }
  }
}
```

### Product Variants

```vue
<template>
  <ProductCard
    :product="product"
    :ui="{
      base: 'border-2 border-primary-200',
      background: 'bg-primary-50'
    }"
  />
</template>
```

## Performance Optimization

### 1. Image Optimization

```vue
<template>
  <NuiImg
    :src="product.image"
    :alt="product.name"
    width="300"
    height="300"
    loading="lazy"
    placeholder
  />
</template>
```

### 2. Lazy Loading

```vue
<template>
  <div v-if="loading" class="animate-pulse">
    <div class="h-48 bg-muted rounded-lg"></div>
  </div>
  <ProductCard
    v-else
    v-for="product in products"
    :key="product.id"
    :product="product"
  />
</template>
```

## Security Considerations

### 1. Payment Security

- Use Stripe Elements for secure payment processing
- Never store raw credit card information
- Implement proper CORS policies
- Use HTTPS in production

### 2. User Authentication

- Implement proper password hashing
- Use JWT tokens for session management
- Implement proper rate limiting
- Validate all user inputs

## Troubleshooting

### Common Issues

1. **Payment processing errors**: Check Stripe configuration
2. **Cart not updating**: Verify Pinia store configuration
3. **Images not loading**: Check image paths and optimization
4. **Build errors**: Check TypeScript types and dependencies

### Performance Issues

1. **Slow product loading**: Implement pagination and lazy loading
2. **Large bundle size**: Optimize imports and use code splitting
3. **Memory usage**: Monitor component lifecycle and state management

## Support

For support and questions:

- [Documentation](../../../docs/README.md)
- [GitHub Issues](https://github.com/nuxt/ui-framework/issues)
- [Discord Community](https://discord.gg/nuxt)

## License

This example is licensed under the MIT License.