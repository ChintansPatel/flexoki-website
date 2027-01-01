// For a new Insight, add Markdown, import it and register it with a unique slug.
// The article page and library listing are generated from this list.
import Website from './technology/how-i-used-ai-to-build-my-personal-website.md'

export const posts = [
  {
    title: 'How I Used AI to Build My Personal Website',
    slug: 'how-i-used-ai-to-build-my-personal-website',
    topics: ['AI'],
    description: 'How I used Claude, GitHub, Vercel and Obsidian to build and publish this site.',
    date: 'Jun 19, 2026',
    minutes: 2,
    Article: Website,
  },
]
