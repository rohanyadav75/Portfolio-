import { ArrowUpRight } from 'lucide-react'
import { projects, wordpressProjects } from '../data/content'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="bg-paper-raised py-24 md:py-32 border-y border-paper-line">
      <div className="container max-w-content">
        <SectionHeading title="Selected work" note="React & WordPress" />

        {/* Featured React / MERN projects */}
        <div className="space-y-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`grid md:grid-cols-[0.9fr_1.1fr] gap-0 rounded-2xl border border-paper-line overflow-hidden ${
                project.featured ? 'bg-ink' : 'bg-paper'
              }`}
            >
              <div
                className={`relative p-8 flex flex-col justify-between min-h-[220px] ${
                  project.featured ? 'text-text-dark' : 'text-text-light bg-paper'
                }`}
              >
                {project.tag && (
                  <span className="self-start font-mono text-[11px] text-amber bg-amber/10 rounded-full px-2.5 py-1 mb-4">
                    {project.tag}
                  </span>
                )}
                <h3 className={`font-display text-3xl leading-tight ${project.featured ? 'text-text-dark' : 'text-text-light'}`}>
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2 mt-6">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className={`font-mono text-[11px] rounded-md border px-2 py-1 ${
                        project.featured ? 'border-ink-line text-text-darkmuted' : 'border-paper-line text-text-muted'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`p-8 flex flex-col justify-between ${project.featured ? 'bg-ink-soft' : 'bg-paper'}`}>
                <div>
                  <p className={`leading-relaxed ${project.featured ? 'text-text-darkmuted' : 'text-text-muted'}`}>
                    {project.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {project.features.map((f, i) => (
                      <li
                        key={i}
                        className={`text-sm leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 ${
                          project.featured ? 'text-text-darkmuted before:text-text-darkmuted/50' : 'text-text-muted before:text-[#B9C0D1]'
                        }`}
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-medium w-fit ${
                    project.featured ? 'text-amber hover:text-amber-soft' : 'text-text-light hover:text-amber-deep'
                  }`}
                >
                  View live project
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* WordPress projects */}
        <div className="mt-20">
          <h3 className="font-display text-2xl text-text-light mb-1">WordPress builds</h3>
          <p className="text-text-muted mb-8">13+ themes and plugins, 6+ full client sites shipped.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-paper-line rounded-2xl overflow-hidden border border-paper-line">
            {wordpressProjects.map((wp) => (
              <a
                key={wp.title}
                href={wp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-paper p-6 hover:bg-paper-raised transition-colors flex flex-col justify-between min-h-[150px]"
              >
                <div>
                  <h4 className="font-display text-lg text-text-light">{wp.title}</h4>
                  <p className="text-sm text-text-muted mt-2 leading-relaxed">{wp.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-mono text-text-muted group-hover:text-amber-deep transition-colors">
                  visit site
                  <ArrowUpRight size={13} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
