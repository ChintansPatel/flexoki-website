import SiteNav from '@/components/SiteNav'
import { posts } from '@/content/writing/posts'
import Library from './Library'

export const metadata = { title: 'Insights | Chintan Patel' }

export default function Insights() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold mb-4">Chintan Patel</h1>
        <SiteNav current="/insights" />
      </header>
      <section className="space-y-2">
        <h2 className="text-2xl font-bold">Insights</h2>
        <p className="leading-relaxed">Perspectives on the decisions behind business intelligence, data and AI, from defining a metric to leading a team.</p>
      </section>
      <Library posts={posts.map(({ Article, ...entry }) => entry)} />
    </main>
  )
}
