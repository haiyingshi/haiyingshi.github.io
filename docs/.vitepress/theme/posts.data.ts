import { createContentLoader } from 'vitepress'

export interface PostItem {
  title: string
  url: string
  date: string
  timestamp: number
  description: string
  tags: string[]
  wordCount: number
  readingTime: number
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

function estimateReading(src?: string): { wordCount: number; readingTime: number } {
  if (!src) return { wordCount: 0, readingTime: 1 }
  // 去掉 frontmatter 与代码块噪声，估算中文字符与英文单词数
  const cleaned = src
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`_\-\[\]()]/g, ' ')
  const cnMatches = cleaned.match(/[\u4e00-\u9fa5]/g) || []
  const enMatches = cleaned.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) || []
  const wordCount = cnMatches.length + enMatches.length
  const readingTime = Math.max(1, Math.ceil(cnMatches.length / 320 + enMatches.length / 200))
  return { wordCount, readingTime }
}

export default createContentLoader('posts/*.md', {
  includeSrc: true,
  transform(rawData): PostItem[] {
    return rawData
      .filter((page) => page.url !== '/posts/' && page.frontmatter?.draft !== true)
      .map((page) => {
        const timestamp = parseTimestamp(page.frontmatter?.date)
        const { wordCount, readingTime } = estimateReading(page.src)
        return {
          title: String(page.frontmatter?.title || '未命名文章'),
          url: page.url,
          date: formatDate(page.frontmatter?.date, timestamp),
          timestamp,
          description: String(page.frontmatter?.description || ''),
          tags: Array.isArray(page.frontmatter?.tags)
            ? page.frontmatter.tags.map(String)
            : [],
          wordCount,
          readingTime
        }
      })
      .sort((a, b) => b.timestamp - a.timestamp || b.url.localeCompare(a.url))
  }
})
