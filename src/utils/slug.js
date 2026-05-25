export function slugify(value = '') {
  const slug = value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[\u4e00-\u9fa5]+/g, (match) => encodeURIComponent(match).toLowerCase())
    .replace(/[^a-z0-9%]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return slug || `post-${Date.now()}`
}

export function ensureUniqueSlug(baseSlug, items, currentId = null) {
  let nextSlug = baseSlug
  let index = 2

  while (items.some((item) => item.slug === nextSlug && item.id !== currentId)) {
    nextSlug = `${baseSlug}-${index}`
    index += 1
  }

  return nextSlug
}
