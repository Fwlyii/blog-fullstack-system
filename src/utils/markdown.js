export function stripMarkdown(markdown = '') {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function createExcerpt(markdown = '', length = 120) {
  const text = stripMarkdown(markdown)

  if (text.length <= length) return text

  return `${text.slice(0, length).replace(/\s+\S*$/, '')}...`
}

export function estimateReadingMinutes(markdown = '') {
  const text = stripMarkdown(markdown)
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const words = text.replace(/[\u4e00-\u9fa5]/g, ' ').split(/\s+/).filter(Boolean).length
  const units = chineseChars + words

  return Math.max(1, Math.ceil(units / 360))
}
