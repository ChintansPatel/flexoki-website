import { notFound } from 'next/navigation'
import { posts } from '@/content/writing/posts'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

async function getPost({ params }: Props) {
  const { slug } = await params
  return posts.find(post => post.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const { title, description } = await getPost(props)
  return { title: title + ' | Chintan Patel', description }
}

export default async function Insight(props: Props) {
  const { topics, title, date, minutes, Article } = await getPost(props)
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <a className="text-fx-red hover:underline" href="/insights">← Insights</a>
      <article className="space-y-5">
        <header className="space-y-3">
          <p className="text-sm text-fx-700">{topics.join(' · ')}</p>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-sm text-fx-700">Chintan Patel · {date && date + ' · '}{minutes} min read</p>
        </header>
        <Article />
      </article>
      <footer className="flex gap-6 border-t border-fx-200 pt-5 text-fx-red">
        <a href="/insights">All insights</a>
        <a href="/resume">View my résumé</a>
      </footer>
    </main>
  )
}
