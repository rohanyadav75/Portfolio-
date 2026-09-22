import { motion } from 'framer-motion'
import { experience } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="bg-paper py-24 md:py-32">
      <div className="container max-w-content">
        <Reveal>
          <SectionHeading title="Career timeline" note="in order" />
        </Reveal>

        <div className="relative">
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-paper-line" aria-hidden="true" />

          <ol className="space-y-14">
            {experience.map((job, index) => (
              <Reveal key={job.company} delay={index * 0.08}>
                <motion.li
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="relative pl-10 sm:pl-12"
                >
                  <span
                    className={`absolute left-0 top-1.5 h-[18px] w-[18px] rounded-full border-4 ${
                      job.current ? 'border-amber bg-paper' : 'border-[#B9C0D1] bg-paper'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                    <h3 className="font-display text-2xl text-text-light">{job.role}</h3>
                    {job.current && (
                      <span className="font-mono text-[11px] text-amber-deep bg-amber/15 rounded-full px-2 py-0.5">
                        current
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 text-sm text-text-muted mb-4">
                    <span>{job.company}</span>
                    <span className="text-paper-line">/</span>
                    <span className="font-mono text-xs">{job.period}</span>
                  </div>

                  <ul className="space-y-2">
                    {job.points.map((point, i) => (
                      <li key={i} className="text-text-muted leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#B9C0D1]">
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
