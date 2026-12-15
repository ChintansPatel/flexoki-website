const links = [
  ['/', 'About'],
  ['/insights', 'Insights'],
  ['/case-studies', 'Case Studies'],
  ['/bookshelf', 'Bookshelf'],
  ['/projects', 'Projects'],
]

export default function SiteNav({ current }: { current?: string }) {
  return (
    <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-x-6 text-fx-red">
      {links.map(([href, label]) => (
        <a
          key={href}
          href={href}
          aria-current={current === href ? 'page' : undefined}
          className="hover:text-fx-orange transition-colors aria-[current=page]:font-semibold"
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
