import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiInput from '@/components/forms/NuiInput.vue'

describe('NuiInput', () => {
  it('renders an input element', () => {
    const wrapper = mount(NuiInput)
    expect(wrapper.find('input').exists()).toBe(true)
  })

  it('renders label when provided', () => {
    const wrapper = mount(NuiInput, {
      props: {
        label: 'Test Input'
      }
    })
    expect(wrapper.find('label').exists()).toBe(true)
    expect(wrapper.find('label').text()).toBe('Test Input')
  })

  it('applies base input classes', () => {
    const wrapper = mount(NuiInput)
    const input = wrapper.find('input')
    expect(input.classes()).toContain('flex')
    expect(input.classes()).toContain('h-10')
    expect(input.classes()).toContain('w-full')
  })

  it('binds modelValue correctly', async () => {
    const wrapper = mount(NuiInput, {
      props: {
        modelValue: 'test'
      }
    })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('test')
  })

  it('emits update:modelValue when input changes', async () => {
    const wrapper = mount(NuiInput, {
      props: {
        modelValue: ''
      }
    })
    const input = wrapper.find('input')
    await input.setValue('new value')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['new value'])
  })

  it('applies custom class', () => {
    const wrapper = mount(NuiInput, {
      props: {
        class: 'custom-input'
      }
    })
    expect(wrapper.find('input').classes()).toContain('custom-input')
  })

  it('handles disabled state', () => {
    const wrapper = mount(NuiInput, {
      props: {
        disabled: true
      }
    })
    const input = wrapper.find('input')
    expect(input.attributes('disabled')).toBeDefined()
  })

  it('respects custom id', () => {
    const wrapper = mount(NuiInput, {
      props: {
        id: 'custom-input'
      }
    })
    expect(wrapper.find('input').attributes('id')).toBe('custom-input')
  })

  it('associates label with input using for attribute', () => {
    const wrapper = mount(NuiInput, {
      props: {
        label: 'Test Input',
        id: 'test-input'
      }
    })
    expect(wrapper.find('label').attributes('for')).toBe('test-input')
  })
})
