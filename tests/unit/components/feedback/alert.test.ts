import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiAlert from '@/components/feedback/NuiAlert.vue'

describe('NuiAlert', () => {
  it('renders an alert element', () => {
    const wrapper = mount(NuiAlert)
    expect(wrapper.find('.nui-alert').exists()).toBe(true)
  })

  it('renders default slot content', () => {
    const wrapper = mount(NuiAlert, {
      slots: {
        default: 'Alert message'
      }
    })
    expect(wrapper.text()).toBe('Alert message')
  })

  it('applies base alert classes', () => {
    const wrapper = mount(NuiAlert)
    const alert = wrapper.find('.nui-alert')
    expect(alert.classes()).toContain('rounded-lg')
    expect(alert.classes()).toContain('p-4')
  })

  it('shows icon by default', () => {
    const wrapper = mount(NuiAlert)
    expect(wrapper.find('.nui-alert-icon').exists()).toBe(true)
  })

  it('applies custom class', () => {
    const wrapper = mount(NuiAlert, {
      props: {
        class: 'custom-alert'
      }
    })
    expect(wrapper.find('.nui-alert').classes()).toContain('custom-alert')
  })

  it('applies variant classes', () => {
    const wrapper = mount(NuiAlert, {
      props: {
        variant: 'error'
      }
    })
    const alert = wrapper.find('.nui-alert')
    expect(alert.classes()).toContain('bg-error/10')
    expect(alert.classes()).toContain('text-error')
  })

  it('hides icon when showIcon is false', () => {
    const wrapper = mount(NuiAlert, {
      props: {
        showIcon: false
      }
    })
    expect(wrapper.find('.nui-alert-icon').exists()).toBe(false)
  })

  it('respects custom id', () => {
    const wrapper = mount(NuiAlert, {
      props: {
        id: 'custom-alert'
      }
    })
    expect(wrapper.find('.nui-alert').attributes('id')).toBe('custom-alert')
  })
})
