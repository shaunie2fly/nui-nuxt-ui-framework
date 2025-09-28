<script setup lang="ts">
import { ref, computed } from 'vue'

// Basic inputs
const basicInput = ref('')
const emailInput = ref('')
const passwordInput = ref('')
const numberInput = ref('')

// Clearable input
const clearableInput = ref('')

// Textarea
const textareaValue = ref('')
const autoResizeValue = ref('')

// Select options
const selectOptions = [
  { label: 'Vue.js', value: 'vue' },
  { label: 'React', value: 'react' },
  { label: 'Angular', value: 'angular' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Solid', value: 'solid' }
]

const singleSelect = ref('')
const multiSelect = ref([])
const searchableSelect = ref('')

// Checkbox
const singleCheckbox = ref(false)
const checkedCheckbox = ref(true)
const indeterminateCheckbox = ref(false)
const isIndeterminate = computed(() => indeterminateCheckbox.value === null)

// Toggle
const singleToggle = ref(false)
const activeToggle = ref(true)

// Checkbox group
const checkboxGroup = ref([])

// Form
const form = ref({
  name: '',
  email: '',
  country: '',
  phone: '',
  message: '',
  terms: false,
  newsletter: false
})

const errors = ref({
  name: '',
  email: ''
})

const isSubmitting = ref(false)

const countryOptions = [
  { label: 'United States', value: 'us' },
  { label: 'Canada', value: 'ca' },
  { label: 'United Kingdom', value: 'uk' },
  { label: 'Australia', value: 'au' },
  { label: 'Germany', value: 'de' },
  { label: 'France', value: 'fr' },
  { label: 'Japan', value: 'jp' }
]

const isFormValid = computed(() => {
  return form.value.name && form.value.email && form.value.country && form.value.terms && !errors.value.name && !errors.value.email
})

const validateForm = () => {
  errors.value = { name: '', email: '' }

  if (!form.value.name) {
    errors.value.name = 'Name is required'
  }

  if (!form.value.email) {
    errors.value.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Please enter a valid email address'
  }

  return !errors.value.name && !errors.value.email
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true
  console.log('Form submitted:', form.value)

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000))

  alert('Form submitted successfully!')
  isSubmitting.value = false
}

const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    country: '',
    phone: '',
    message: '',
    terms: false,
    newsletter: false
  }
  errors.value = { name: '', email: '' }
}
</script>

<template>
  <div class="space-y-8">
    <!-- Input Fields -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Input Fields</h3>
      <div class="space-y-4">
        <div>
          <p class="text-sm text-muted-foreground mb-2">Basic Inputs</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NuiInput v-model="basicInput" placeholder="Basic input" />
            <NuiInput v-model="emailInput" type="email" placeholder="Email input" />
            <NuiInput v-model="passwordInput" type="password" placeholder="Password input" />
            <NuiInput v-model="numberInput" type="number" placeholder="Number input" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Input Variants</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <NuiInput variant="outline" placeholder="Outline style" />
            <NuiInput variant="filled" placeholder="Filled style" />
            <NuiInput variant="underlined" placeholder="Underlined style" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Input States</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NuiInput placeholder="Normal input" />
            <NuiInput placeholder="Disabled input" disabled />
            <NuiInput placeholder="Readonly input" readonly value="Read only value" />
            <NuiInput placeholder="Error input" error="This field is required" />
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Input with Prefix/Suffix</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NuiInput placeholder="Amount" prefix="$" />
            <NuiInput placeholder="Website" suffix=".com" />
            <NuiInput placeholder="Search">
              <template #prefix>
                <span class="i-lucide-search" />
              </template>
            </NuiInput>
            <NuiInput placeholder="Password">
              <template #suffix>
                <span class="i-lucide-eye-off" />
              </template>
            </NuiInput>
          </div>
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Clearable Input</p>
          <NuiInput v-model="clearableInput" placeholder="Type to see clear button" clearable />
        </div>
      </div>
    </div>

    <!-- Textarea -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Textarea</h3>
      <div class="space-y-4">
        <NuiTextarea v-model="textareaValue" placeholder="Basic textarea" />
        <NuiTextarea
          v-model="autoResizeValue"
          placeholder="Auto-resize textarea"
          auto-resize
          :min-rows="3"
          :max-rows="8"
        />
      </div>
    </div>

    <!-- Select -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Select</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NuiSelect
          v-model="singleSelect"
          :options="selectOptions"
          placeholder="Select an option"
        />
        <NuiSelect
          v-model="multiSelect"
          :options="selectOptions"
          multiple
          placeholder="Select multiple options"
        />
        <NuiSelect
          v-model="searchableSelect"
          :options="selectOptions"
          searchable
          placeholder="Search and select"
        />
        <NuiSelect
          :options="selectOptions"
          placeholder="Disabled select"
          disabled
        />
      </div>
    </div>

    <!-- Checkbox and Toggle -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Checkbox and Toggle</h3>
      <div class="space-y-4">
        <div class="flex flex-wrap gap-4">
          <NuiCheckbox v-model="singleCheckbox" label="Single checkbox" />
          <NuiCheckbox v-model="checkedCheckbox" label="Checked checkbox" />
          <NuiCheckbox disabled label="Disabled checkbox" />
          <NuiCheckbox v-model="indeterminateCheckbox" :indeterminate="isIndeterminate" label="Indeterminate" />
        </div>

        <div class="flex flex-wrap gap-4">
          <NuiToggle v-model="singleToggle" label="Toggle switch" />
          <NuiToggle v-model="activeToggle" label="Active toggle" />
          <NuiToggle disabled label="Disabled toggle" />
        </div>

        <div>
          <p class="text-sm text-muted-foreground mb-2">Checkbox Group</p>
          <div class="space-y-2">
            <NuiCheckbox v-model="checkboxGroup" value="vue" label="Vue.js" />
            <NuiCheckbox v-model="checkboxGroup" value="react" label="React" />
            <NuiCheckbox v-model="checkboxGroup" value="angular" label="Angular" />
            <p class="text-sm text-muted-foreground">Selected: {{ checkboxGroup.join(', ') }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Form Example -->
    <div>
      <h3 class="text-lg font-semibold mb-4">Complete Form Example</h3>
      <NuiCard>
        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NuiInput
              v-model="form.name"
              label="Full Name"
              placeholder="Enter your full name"
              :error="errors.name"
              required
            />
            <NuiInput
              v-model="form.email"
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              :error="errors.email"
              required
            />
            <NuiSelect
              v-model="form.country"
              label="Country"
              :options="countryOptions"
              placeholder="Select your country"
              required
            />
            <NuiInput
              v-model="form.phone"
              type="tel"
              label="Phone Number"
              placeholder="Enter your phone number"
            />
          </div>

          <NuiTextarea
            v-model="form.message"
            label="Message"
            placeholder="Enter your message here..."
            :min-rows="4"
          />

          <div class="space-y-2">
            <NuiCheckbox v-model="form.terms" label="I agree to the terms and conditions" />
            <NuiCheckbox v-model="form.newsletter" label="Subscribe to newsletter" />
          </div>

          <div class="flex justify-end gap-2">
            <NuiButton type="button" variant="ghost" @click="resetForm">
              Reset
            </NuiButton>
            <NuiButton type="submit" :disabled="!isFormValid || isSubmitting">
              {{ isSubmitting ? 'Submitting...' : 'Submit Form' }}
            </NuiButton>
          </div>
        </form>
      </NuiCard>
    </div>
  </div>
</template>
