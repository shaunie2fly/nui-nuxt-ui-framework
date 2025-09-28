import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiButton from '@/components/elements/NuiButton.vue'

describe('NuiButton', () => {
  it('renders a button element', () => {
    const wrapper = mount(NuiButton)
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('renders default slot content', () => {
    const wrapper = mount(NuiButton, {
      slots: {
        default: 'Click me'
      }
    })
    expect(wrapper.text()).toBe('Click me')
  })

  it('applies base classes', () => {
    const wrapper = mount(NuiButton)
    const button = wrapper.find('button')
    expect(button.classes()).toContain('inline-flex')
    expect(button.classes()).toContain('items-center')
    expect(button.classes()).toContain('justify-center')
  })

  it('applies custom class', () => {
    const wrapper = mount(NuiButton, {
      props: {
        class: 'custom-class'
      }
    })
    expect(wrapper.find('button').classes()).toContain('custom-class')
  })

  it('handles disabled state', () => {
    const wrapper = mount(NuiButton, {
      props: {
        disabled: true
      }
    })
    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
    expect(button.classes()).toContain('cursor-not-allowed')
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(NuiButton)
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(NuiButton, {
      props: {
        disabled: true
      }
    })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('has correct button role', () => {
    const wrapper = mount(NuiButton)
    expect(wrapper.find('button').attributes('role')).toBe('button')
  })

  it('respects custom id', () => {
    const wrapper = mount(NuiButton, {
      props: {
        id: 'custom-button'
      }
    })
    expect(wrapper.find('button').attributes('id')).toBe('custom-button')
  })
})
