import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import NuiHero from '@/components/marketing/NuiHero.vue'

describe('NuiHero', () => {
  it('renders a hero section', () => {
    const wrapper = mount(NuiHero)
    expect(wrapper.find('.nui-hero').exists()).toBe(true)
  })

  it('applies base hero classes', () => {
    const wrapper = mount(NuiHero)
    const hero = wrapper.find('.nui-hero')
    expect(hero.classes()).toContain('relative')
    expect(hero.classes()).toContain('overflow-hidden')
  })

  it('renders title slot content', () => {
    const wrapper = mount(NuiHero, {
      slots: {
        title: 'Hero Title'
      }
    })
    expect(wrapper.text()).toContain('Hero Title')
  })

  it('renders description slot content', () => {
    const wrapper = mount(NuiHero, {
      slots: {
        description: 'Hero description'
      }
    })
    expect(wrapper.text()).toContain('Hero description')
  })

  it('renders actions slot content', () => {
    const wrapper = mount(NuiHero, {
      slots: {
        actions: '<button>Call to Action</button>'
      }
    })
    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.find('button').text()).toBe('Call to Action')
  })

  it('applies custom class', () => {
    const wrapper = mount(NuiHero, {
      props: {
        class: 'custom-hero'
      }
    })
    expect(wrapper.find('.nui-hero').classes()).toContain('custom-hero')
  })

  it('applies variant classes', () => {
    const wrapper = mount(NuiHero, {
      props: {
        variant: 'center'
      }
    })
    const hero = wrapper.find('.nui-hero')
    expect(hero.classes()).toContain('text-center')
  })

  it('respects custom id', () => {
    const wrapper = mount(NuiHero, {
      props: {
        id: 'custom-hero'
      }
    })
    expect(wrapper.find('.nui-hero').attributes('id')).toBe('custom-hero')
  })
})
