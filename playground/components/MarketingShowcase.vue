<script setup lang="ts">
const featureItems = [
  {
    title: 'Fast Performance',
    description: 'Optimized for speed with tree-shaking and lazy loading',
    icon: 'i-lucide-zap'
  },
  {
    title: 'Accessible',
    description: 'Built with accessibility in mind following WCAG guidelines',
    icon: 'i-lucide-universal-access'
  },
  {
    title: 'Customizable',
    description: 'Extensive theming options to match your brand',
    icon: 'i-lucide-palette'
  }
]

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for small projects',
    features: ['Basic Components', 'Community Support', 'MIT License'],
    button: { label: 'Get Started', variant: 'outline' as const }
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For professional developers',
    features: ['All Components', 'Priority Support', 'Advanced Themes', 'Commercial License'],
    button: { label: 'Choose Pro', variant: 'primary' as const },
    highlighted: true
  },
  {
    name: 'Enterprise',
    price: '$99',
    description: 'For large organizations',
    features: ['Everything in Pro', 'Custom Development', 'SLA Support', 'Dedicated Account Manager'],
    button: { label: 'Contact Sales', variant: 'outline' as const }
  }
]
</script>

<template>
  <div class="space-y-8">
    <!-- Hero Section -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Hero Section</h3>
      <NuiHero
        title="Build Beautiful UIs Faster"
        description="Nuxt UI Framework provides a comprehensive set of components for building modern web applications."
        alignment="center"
      >
        <template #actions>
          <div class="flex gap-4 justify-center">
            <NuiButton size="lg">Get Started</NuiButton>
            <NuiButton variant="outline" size="lg">Learn More</NuiButton>
          </div>
        </template>
      </NuiHero>
    </div>

    <!-- Feature Cards -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Feature Cards</h3>
      <NuiFeatureCards
        :items="featureItems"
        :columns="3"
      />
    </div>

    <!-- Pricing Grid -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Pricing Grid</h3>
      <NuiPricingGrid :tiers="pricingTiers" />
    </div>
  </div>
</template>
