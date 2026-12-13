import SiteNav from '@/components/SiteNav'
import { projects } from '@/content/projects'

export const metadata = { title: 'Projects | Chintan Patel' }

export default function Projects() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
      <header className="text-center">
        <h1 className="text-3xl font-bold mb-4 text-fx-black">Chintan Patel</h1>
        <SiteNav current="/projects" />
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-fx-black">Projects</h2>
        <ul className="space-y-6">
          {projects.map(project => (
            <li key={project.href} className="space-y-1">
              <a href={project.href} className="text-lg text-fx-red hover:text-fx-orange transition-colors">
                {project.title}
              </a>
              <p className="text-fx-700 leading-relaxed">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
