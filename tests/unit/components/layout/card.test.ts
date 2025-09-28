import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiCard from '@/components/layout/NuiCard.vue'

describe('NuiCard', () => {
  it('renders a card element', () => {
    const wrapper = mount(NuiCard)
    expect(wrapper.find('.nui-card').exists()).toBe(true)
  })

  it('applies base card classes', () => {
    const wrapper = mount(NuiCard)
    const card = wrapper.find('.nui-card')
    expect(card.classes()).toContain('rounded-lg')
    expect(card.classes()).toContain('bg-card')
    expect(card.classes()).toContain('border')
  })

  it('applies custom class', () => {
    const wrapper = mount(NuiCard, {
      props: {
        class: 'custom-card'
      }
    })
    expect(wrapper.find('.nui-card').classes()).toContain('custom-card')
  })

  it('renders default slot content', () => {
    const wrapper = mount(NuiCard, {
      slots: {
        default: 'Card content'
      }
    })
    expect(wrapper.text()).toBe('Card content')
  })

  it('has correct role when clickable', () => {
    const wrapper = mount(NuiCard, {
      props: {
        clickable: true
      }
    })
    expect(wrapper.find('.nui-card').attributes('role')).toBe('button')
  })

  it('has tabindex when clickable', () => {
    const wrapper = mount(NuiCard, {
      props: {
        clickable: true
      }
    })
    expect(wrapper.find('.nui-card').attributes('tabindex')).toBe('0')
  })

  it('emits click event when clicked', async () => {
    const wrapper = mount(NuiCard, {
      props: {
        clickable: true
      }
    })
    await wrapper.find('.nui-card').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('respects custom id', () => {
    const wrapper = mount(NuiCard, {
      props: {
        id: 'custom-card'
      }
    })
    expect(wrapper.find('.nui-card').attributes('id')).toBe('custom-card')
  })
})
