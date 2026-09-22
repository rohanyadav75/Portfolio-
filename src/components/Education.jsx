import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="bg-paper py-24 md:py-32">
      <div className="container max-w-content">
        <Reveal>
          <SectionHeading title="Academic background" note="education" />
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((ed, index) => (
            <Reveal key={ed.degree} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="flex gap-4 border-t border-paper-line pt-6"
              >
                <GraduationCap className="text-amber-deep shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-text-light font-medium">{ed.degree}</p>
                  <p className="text-text-muted text-sm mt-1">{ed.school}</p>
                  <p className="font-mono text-xs text-text-muted mt-2">{ed.period}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
