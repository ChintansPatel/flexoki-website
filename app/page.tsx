import AboutContent from '@/content/about.md'
import { posts } from '@/content/writing/posts'
import { books } from '@/content/bookshelf/books'
import styles from './garden.module.css'

function Sprig() {
  return (
    <svg aria-hidden="true" className={styles.sprig} viewBox="0 0 200 210" fill="none" stroke="currentColor">
      <defs>
        <g id="leaf">
          <path d="M0 0Q-13 -35 47 -41Q37 -1 0 0Z" fill="currentColor" fillOpacity=".07"/>
          <path d="M0 0Q13 -20 47 -41"/>
          {Array.from({length: 10}, (_, i) => (
            <path key={i} strokeWidth=".48" d={`M${3+i*2.8} ${-6-i*2.6}q0 -7 ${4+i*.7} ${-16+i*.6} M${3+i*2.8} ${-6-i*2.6}q10 -1 ${18-i*.7} -8`}/>
          ))}
        </g>
      </defs>
      <path d="M197 203Q139 88 68 40M168 151Q123 94 56 122M125 93Q98 42 135 14M151 125Q139 83 177 52M97 115Q61 88 31 95"/>
      {['translate(77 47) scale(-1 1) rotate(-20)','translate(104 71) scale(-1 .8) rotate(-54)',
        'translate(114 61) rotate(-52) scale(.72)','translate(119 77) rotate(6)',
        'translate(149 102) rotate(18) scale(.8)','translate(170 59) rotate(-24) scale(.66)',
        'translate(137 119) scale(-1 .85) rotate(-16)','translate(71 117) scale(-1 -1) rotate(-10)',
        'translate(104 114) scale(-.78 -1) rotate(13)','translate(146 130) scale(-.64 -1) rotate(36)',
        'translate(172 157) rotate(-26) scale(.89)','translate(40 95) scale(-.7 .7) rotate(-54)'
      ].map(transform => <use key={transform} href="#leaf" transform={transform}/>)}
    </svg>
  )
}

const covers = [
  ['misbehaving', 'Misbehaving', 'Richard H. Thaler', '♞'],
  ['nudge', 'Nudge', 'Thaler & Sunstein', '☞'],
  ['the-story-of-my-experiments-with-truth', 'Gandhi', 'An Autobiography', '☼'],
]

export default function Home() {
  return (
    <main className={styles.garden}>
      <header>
        <strong>Chintan Patel</strong>
        <nav>
          <a href="#about">About</a>
          <a href="/writing">Writing</a>
          <a href="/bookshelf">Bookshelf</a>
          <a href="#projects">Projects</a>
        </nav>
      </header>
      <section id="about">
        <Sprig />
        <h1>Hello, I’m<br/>Chintan.</h1>
        <p className={styles.intro}>I live near Chicago and write about technology, business, and the books I read.</p>
        <details>
          <summary>More about me</summary>
          <AboutContent />
        </details>
      </section>
      <section>
        <h2><a href="/writing">Writing</a></h2>
        {posts.slice(0, 3).map(post => (
          <a className={styles.row} key={post.slug} href={'/writing/' + post.slug}>
            {post.title}<span aria-hidden="true">→</span>
          </a>
        ))}
      </section>
      <section>
        <h2><a href="/bookshelf">Bookshelf</a></h2>
        <div className={styles.shelf}>
          {covers.map(([slug, title, author, symbol]) => (
            <a key={slug} href={'/bookshelf/' + slug} aria-label={books.find(book => book.slug === slug)?.title}>
              {title}<span aria-hidden="true">{symbol}</span><small>{author}</small>
            </a>
          ))}
        </div>
      </section>
      <section id="projects">
        <h2>Projects</h2>
        <a href="/etf-atlas.html">ETF Atlas ↗</a>
      </section>
      <footer>
        <a href="https://www.linkedin.com/in/chintanpatel42">LinkedIn ↗</a>
        <a href="/resume">Résumé</a>
        <small>Colors by <a href="https://stephango.com/flexoki">Flexoki</a></small>
      </footer>
    </main>
  )
}
