'use client'

import { useState } from 'react'
import type { posts as entries } from '@/content/writing/posts'

type Entry = Omit<(typeof entries)[number], 'Article'>

export default function Library({ posts }: { posts: Entry[] }) {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All')
  const topics = ['All', ...new Set(posts.flatMap(post => post.topics))]
  const matches = posts.filter(post =>
    (topic === 'All' || post.topics.includes(topic)) &&
    [post.title, post.description, ...post.topics].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <section aria-label="Article library">
      <input type="search" aria-label="Search insights" placeholder="Search insights…"
        className="w-full rounded-md border border-fx-200 bg-transparent px-4 py-3 focus:outline-fx-red"
        value={query} onChange={e => setQuery(e.target.value)} />
      <div className="flex flex-wrap gap-2 my-4" role="group" aria-label="Filter by topic">
        {topics.map(name => (
          <button key={name} aria-pressed={name === topic} onClick={() => setTopic(name)}
            className="rounded-full border border-fx-200 px-3 py-2 text-sm cursor-pointer hover:underline aria-pressed:bg-fx-800 aria-pressed:text-fx-paper">
            {name}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">{matches.length} results</span>
      {matches.map(post => (
        <article key={post.slug} className="border-t border-fx-200 py-6 space-y-2">
          <div className="flex flex-wrap justify-between gap-2 text-sm text-fx-700">
            <span>{post.topics.join(' · ')}</span>
            <span>{post.date && post.date + ' · '}{post.minutes} min read</span>
          </div>
          <h3 className="text-xl font-semibold">
            <a className="text-fx-red hover:underline" href={'/insights/' + post.slug}>{post.title}</a>
          </h3>
          <p className="leading-relaxed">{post.description}</p>
        </article>
      ))}
      {!matches.length && (
        <p>No matching articles. <button className="underline cursor-pointer" onClick={() => {
          setQuery('')
          setTopic('All')
        }}>Clear filters</button></p>
      )}
    </section>
  )
}
