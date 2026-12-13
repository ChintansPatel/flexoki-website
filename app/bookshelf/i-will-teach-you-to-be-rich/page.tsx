import BookContent from '@/content/bookshelf/i-will-teach-you-to-be-rich.md'

export default function IWillTeachYouToBeRich() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="space-y-8">

        {/* Book Title */}
        <header>
          <h1 className="text-3xl font-bold mb-2 text-fx-red">I Will Teach You to Be Rich: Ramit Sethi</h1>
        </header>

        <article className="space-y-6 text-justify">
          <BookContent />
        </article>
        <a href="/bookshelf" className="text-fx-red hover:text-fx-orange">← Bookshelf</a>

      </div>
    </main>
  )
}
