import SiteNav from '@/components/SiteNav'
import { studies } from '@/content/case-studies'
import { posts } from '@/content/writing/posts'

export const metadata = { title: 'Case Studies | Chintan Patel' }

export default function CaseStudies() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold mb-4">Chintan Patel</h1>
        <SiteNav current="/case-studies" />
      </header>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Case Studies</h2>
        <p className="leading-relaxed">How I approach problems in BI, data engineering and AI. These examples use my <a className="text-fx-red hover:text-fx-orange" href="/etf-atlas.html">ETF Tracker Atlas</a> so you can check the data behind each decision.</p>
      </section>
      {studies.map(({ slug, topic, title, summary }) => (
        <article key={slug} className="space-y-2 border-t border-fx-200 pt-5">
          <p className="text-xs uppercase tracking-wider text-fx-700">{topic}</p>
          <h3 className="text-xl font-semibold">
            <a className="text-fx-red hover:text-fx-orange" href={'/case-studies/' + slug}>{title}</a>
          </h3>
          <p className="leading-relaxed">{summary}</p>
        </article>
      ))}
      <footer className="border-t border-fx-200 pt-5 space-y-5">
        <a className="text-fx-red hover:text-fx-orange" href="/resume">View my résumé →</a>
        <details>
          <summary className="cursor-pointer">Earlier essays</summary>
          {posts.map(post => (
            <a key={post.slug} className="block mt-3 text-fx-red hover:text-fx-orange" href={'/writing/' + post.slug}>{post.title}</a>
          ))}
        </details>
      </footer>
    </main>
  )
}
