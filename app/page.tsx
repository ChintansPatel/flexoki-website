import SiteNav from '@/components/SiteNav'
import AboutContent from '@/content/about.md'
import { posts } from '@/content/writing/posts'

export const metadata = {
  title: 'Chintan Patel | Business Intelligence, Data & AI',
  description: 'IT Development Manager at Vi and Chicago Booth MBA candidate writing about data, business intelligence and AI leadership.',
}

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold mb-4">Chintan Patel</h1>
        <SiteNav current="/" />
      </header>
      <section className="space-y-5">
        <h2 className="text-2xl font-semibold">Business Intelligence, Data &amp; AI Leadership</h2>
        <AboutContent />
        <div className="flex gap-6 text-fx-red">
          <a className="hover:underline" href="/resume">View my résumé →</a>
          <a className="hover:underline" href="https://www.linkedin.com/in/chintanpatel42">LinkedIn ↗</a>
        </div>
      </section>
      <section className="border-t border-fx-200 pt-6 space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">Selected insights</h2>
          <a href="/insights" className="text-fx-red hover:underline">View all →</a>
        </div>
        {posts.slice(0, 3).map(post => (
          <a key={post.slug} className="block text-fx-red hover:underline" href={'/insights/' + post.slug}>{post.title}</a>
        ))}
      </section>
      <footer className="border-t border-fx-200 pt-5 text-sm text-fx-700">
        Built with <a className="underline" href="https://nextjs.org">Next.js</a>, Tailwind and MDX. Colors by <a className="underline" href="https://stephango.com/flexoki">Steph Ango’s Flexoki</a>.
      </footer>
    </main>
  )
}
