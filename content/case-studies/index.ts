import type { ComponentType } from 'react'

// Add a Markdown file here, import it and register its component as Article.
// Each unique slug creates a page at /case-studies/<slug>.
export const studies: {
  slug: string
  topic: string
  title: string
  summary: string
  Article: ComponentType
}[] = []
