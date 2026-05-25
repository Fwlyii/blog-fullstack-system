import { describe, expect, it } from 'vitest'

import { createExcerpt, estimateReadingMinutes, stripMarkdown } from '../markdown'

describe('markdown utilities', () => {
  it('strips markdown syntax while keeping readable text', () => {
    expect(stripMarkdown('# 标题\n\n[链接](https://example.com) 和 `code`')).toBe('标题 链接 和 code')
  })

  it('creates a short excerpt from markdown content', () => {
    const excerpt = createExcerpt('## 文章\n\n这是一段用于测试摘要生成的内容，它应该被截断。', 18)

    expect(excerpt).toContain('...')
    expect(excerpt.length).toBeLessThanOrEqual(21)
  })

  it('estimates at least one reading minute', () => {
    expect(estimateReadingMinutes('短内容')).toBe(1)
  })
})
