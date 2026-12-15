import { notFound } from 'next/navigation'
import { studies } from '@/content/case-studies'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }))
}

async function getStudy({ params }: Props) {
  const { slug } = await params
  return studies.find(study => study.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const { title, summary } = await getStudy(props)
  return { title: title + ' | Chintan Patel', description: summary }
}

export default async function Study(props: Props) {
  const { topic, title, Article } = await getStudy(props)
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <a className="text-fx-red hover:text-fx-orange" href="/case-studies">← Case Studies</a>
      <article className="space-y-5">
        <header>
          <p className="text-sm uppercase tracking-wider text-fx-700">{topic}</p>
          <h1 className="text-3xl font-bold mt-2">{title}</h1>
        </header>
        <Article />
      </article>
      <footer className="flex flex-wrap gap-6 border-t border-fx-200 pt-5 text-fx-red">
        <a href="/etf-atlas.html">Explore ETF Tracker Atlas</a>
        <a href="/resume">View my résumé</a>
      </footer>
    </main>
  )
}
