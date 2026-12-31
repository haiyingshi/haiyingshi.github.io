import { createContentLoader } from 'vitepress'

export interface PostItem {
  title: string
  url: string
  date: string
  timestamp: number
  description: string
  tags: string[]
}

declare const data: PostItem[]
export { data }

function parseTimestamp(raw: unknown): number {
  if (!raw) return 0
  if (raw instanceof Date) return raw.getTime()
  const text = String(raw).trim()
  // 兼容 "YYYY-MM-DD HH:mm:ss" 格式，按东八区解析保证本地与 CI 顺序一致
  const normalized = /^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}(:\d{2})?$/.test(text)
    ? `${text.replace(/\s+/, 'T')}+08:00`
    : text
  const ts = Date.parse(normalized)
  return Number.isNaN(ts) ? 0 : ts
}

function formatDate(raw: unknown, ts: number): string {
  if (!ts) return raw ? String(raw) : ''
  const d = new Date(ts)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export default createContentLoader('posts/*.md', {
  transform(rawData): PostItem[] {
    return rawData
      .filter((page) => page.url !== '/posts/' && page.frontmatter?.draft !== true)
      .map((page) => {
        const timestamp = parseTimestamp(page.frontmatter?.date)
        return {
          title: String(page.frontmatter?.title || '未命名文章'),
          url: page.url,
          date: formatDate(page.frontmatter?.date, timestamp),
          timestamp,
          description: String(page.frontmatter?.description || ''),
          tags: Array.isArray(page.frontmatter?.tags)
            ? page.frontmatter.tags.map(String)
            : []
        }
      })
      .sort((a, b) => b.timestamp - a.timestamp || b.url.localeCompare(a.url))
  }
})
