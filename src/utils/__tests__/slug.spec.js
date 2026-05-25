import { describe, expect, it } from 'vitest'

import { ensureUniqueSlug, slugify } from '../slug'

describe('slug utilities', () => {
  it('turns mixed title text into a safe slug', () => {
    expect(slugify('Vue Router 动态路由 01')).toBe('vue-router-%e5%8a%a8%e6%80%81%e8%b7%af%e7%94%b1-01')
  })

  it('adds a number when the slug already exists', () => {
    const items = [
      { id: '1', slug: 'post-title' },
      { id: '2', slug: 'post-title-2' }
    ]

    expect(ensureUniqueSlug('post-title', items)).toBe('post-title-3')
  })

  it('keeps the same slug when editing the current item', () => {
    const items = [{ id: '1', slug: 'post-title' }]

    expect(ensureUniqueSlug('post-title', items, '1')).toBe('post-title')
  })
})
