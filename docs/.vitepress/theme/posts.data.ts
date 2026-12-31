import { createContentLoader } from 'vitepress'

export interface PostItem {
  title: string
  url: string
  date: string
  description: string
  tags: string[]
}

declare const data: PostItem[]
export { data }

function formatDate(raw: unknown): string {
  if (!raw) return ''
  const d = new Date(String(raw))
  if (Number.isNaN(d.getTime())) return String(raw)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export default createContentLoader('posts/*.md', {
  transform(rawData): PostItem[] {
    return rawData
      .filter((page) => page.url !== '/posts/' && page.frontmatter?.draft !== true)
      .map((page) => ({
        title: String(page.frontmatter?.title || '未命名文章'),
        url: page.url,
        date: formatDate(page.frontmatter?.date),
        description: String(page.frontmatter?.description || ''),
        tags: Array.isArray(page.frontmatter?.tags)
          ? page.frontmatter.tags.map(String)
          : []
      }))
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }
})
