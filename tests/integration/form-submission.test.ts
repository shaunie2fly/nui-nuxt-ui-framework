import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiForm from '@/components/forms/NuiForm.vue'
import NuiInput from '@/components/forms/NuiInput.vue'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('Form Submission Integration', () => {
  it('handles form submission with validation', async () => {
    const wrapper = mount({
      template: `
        <NuiForm @submit="handleSubmit">
          <NuiInput
            v-model="formData.name"
            label="Name"
            required
          />
          <NuiInput
            v-model="formData.email"
            label="Email"
            type="email"
            required
          />
          <NuiButton type="submit">Submit</NuiButton>
        </NuiForm>
      `,
      components: { NuiForm, NuiInput, NuiButton },
      data() {
        return {
          formData: {
            name: '',
            email: ''
          }
        }
      },
      methods: {
        handleSubmit(data: any) {
          this.$emit('submit', data)
        }
      }
    })

    // Test form validation
    const submitButton = wrapper.find('button[type="submit"]')
    await submitButton.trigger('click')

    // Should emit validation error
    expect(wrapper.emitted('submit')).toBeFalsy()

    // Fill form
    const nameInput = wrapper.find('input[type="text"]')
    const emailInput = wrapper.find('input[type="email"]')

    await nameInput.setValue('John Doe')
    await emailInput.setValue('john@example.com')

    // Submit again
    await submitButton.trigger('click')

    // Should emit submit event with form data
    expect(wrapper.emitted('submit')).toBeTruthy()
    expect(wrapper.emitted('submit')[0][0]).toEqual({
      name: 'John Doe',
      email: 'john@example.com'
    })
  })

  it('handles form reset functionality', async () => {
    const wrapper = mount({
      template: `
        <NuiForm @reset="handleReset">
          <NuiInput
            v-model="formData.name"
            label="Name"
          />
          <NuiButton type="reset">Reset</NuiButton>
        </NuiForm>
      `,
      components: { NuiForm, NuiInput, NuiButton },
      data() {
        return {
          formData: {
            name: 'Initial Value'
          }
        }
      },
      methods: {
        handleReset() {
          this.formData.name = ''
          this.$emit('reset')
        }
      }
    })

    // Fill input
    const nameInput = wrapper.find('input[type="text"]')
    await nameInput.setValue('Modified Value')

    // Reset form
    const resetButton = wrapper.find('button[type="reset"]')
    await resetButton.trigger('click')

    // Should reset to initial state
    expect(wrapper.vm.formData.name).toBe('')
    expect(wrapper.emitted('reset')).toBeTruthy()
  })
})
