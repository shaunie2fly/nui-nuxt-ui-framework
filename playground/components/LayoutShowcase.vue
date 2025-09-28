<script setup lang="ts">
const handleCardClick = (cardName: string) => {
  alert(`Clicked on ${cardName}`)
}
</script>

<template>
  <div class="space-y-8">
    <!-- Cards -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Cards</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Card Variants</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NuiCard variant="default">
              <h4 class="font-semibold mb-2">Default Card</h4>
              <p class="text-sm text-muted-foreground">Standard card appearance</p>
            </NuiCard>

            <NuiCard variant="outlined">
              <h4 class="font-semibold mb-2">Outlined Card</h4>
              <p class="text-sm text-muted-foreground">Bordered card style</p>
            </NuiCard>

            <NuiCard variant="elevated">
              <h4 class="font-semibold mb-2">Elevated Card</h4>
              <p class="text-sm text-muted-foreground">Card with shadow</p>
            </NuiCard>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Card with Header and Footer</p>
          <NuiCard>
            <template #header>
              <h4 class="font-semibold">Card Title</h4>
            </template>

            <p class="text-muted-foreground mb-4">
              This card has a header and footer section. The header can contain titles, actions, or any other content.
            </p>

            <template #footer>
              <div class="flex justify-end gap-2">
                <NuiButton variant="ghost" size="sm">Cancel</NuiButton>
                <NuiButton size="sm">Save</NuiButton>
              </div>
            </template>
          </NuiCard>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Hoverable Cards</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NuiCard hoverable class="cursor-pointer" @click="handleCardClick('Card 1')">
              <h4 class="font-semibold mb-2">Hoverable Card 1</h4>
              <p class="text-sm text-muted-foreground">This card has hover effects</p>
            </NuiCard>

            <NuiCard hoverable class="cursor-pointer" @click="handleCardClick('Card 2')">
              <h4 class="font-semibold mb-2">Hoverable Card 2</h4>
              <p class="text-sm text-muted-foreground">Click me for interaction</p>
            </NuiCard>
          </div>
        </div>
      </div>
    </div>

    <!-- Container -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Containers</h3>
      <div class="space-y-4">
        <NuiContainer size="xs" class="bg-muted p-4">
          <p class="text-sm">Extra Small Container</p>
        </NuiContainer>

        <NuiContainer size="sm" class="bg-muted p-4">
          <p class="text-sm">Small Container</p>
        </NuiContainer>

        <NuiContainer size="md" class="bg-muted p-4">
          <p class="text-sm">Medium Container (Default)</p>
        </NuiContainer>

        <NuiContainer size="lg" class="bg-muted p-4">
          <p class="text-sm">Large Container</p>
        </NuiContainer>

        <NuiContainer fluid class="bg-muted p-4">
          <p class="text-sm">Fluid Container (Full Width)</p>
        </NuiContainer>
      </div>
    </div>

    <!-- Divider -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Dividers</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Horizontal Dividers</p>
          <div class="space-y-2">
            <div>
              <p>Content above divider</p>
              <NuiDivider />
              <p>Content below divider</p>
            </div>

            <NuiDivider variant="dashed" />
            <NuiDivider variant="dotted" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Vertical Divider</p>
          <div class="flex items-center gap-4 h-20">
            <span>Left content</span>
            <NuiDivider orientation="vertical" />
            <span>Right content</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Layout Examples -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Layout Examples</h3>
      <div class="space-y-6">
        <!-- User Profile Layout -->
        <NuiCard>
          <template #header>
            <h4 class="font-semibold">User Profile Layout</h4>
          </template>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NuiAvatar size="lg" fallback="JD" status="online" />
            <div class="col-span-2">
              <h5 class="font-semibold">John Doe</h5>
              <p class="text-sm text-muted-foreground">Software Developer</p>
              <div class="flex gap-2 mt-2">
                <NuiBadge variant="primary">Vue.js</NuiBadge>
                <NuiBadge variant="secondary">TypeScript</NuiBadge>
                <NuiBadge variant="success">Remote</NuiBadge>
              </div>
            </div>
          </div>
        </NuiCard>

        <!-- Stats Dashboard -->
        <NuiCard>
          <template #header>
            <h4 class="font-semibold">Dashboard Layout</h4>
          </template>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <NuiCard variant="outlined" class="text-center">
              <h5 class="text-2xl font-bold text-blue-600">1,234</h5>
              <p class="text-sm text-muted-foreground">Total Users</p>
            </NuiCard>

            <NuiCard variant="outlined" class="text-center">
              <h5 class="text-2xl font-bold text-green-600">89%</h5>
              <p class="text-sm text-muted-foreground">Success Rate</p>
            </NuiCard>

            <NuiCard variant="outlined" class="text-center">
              <h5 class="text-2xl font-bold text-orange-600">45</h5>
              <p class="text-sm text-muted-foreground">Pending</p>
            </NuiCard>

            <NuiCard variant="outlined" class="text-center">
              <h5 class="text-2xl font-bold text-purple-600">$12.3k</h5>
              <p class="text-sm text-muted-foreground">Revenue</p>
            </NuiCard>
          </div>
        </NuiCard>
      </div>
    </div>
  </div>
</template>
