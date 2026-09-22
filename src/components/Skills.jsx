import { motion } from 'framer-motion'
import { skills } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const groupAccent = {
  Frontend: 'border-amber/40 text-text-light hover:border-amber',
  'React ecosystem': 'border-teal/40 text-text-light hover:border-teal',
  'Backend / DB': 'border-[#8C93A6]/50 text-text-light hover:border-[#8C93A6]',
  'Tools & design': 'border-[#8C93A6]/50 text-text-light hover:border-[#8C93A6]',
}

export default function Skills() {
  return (
    <section id="skills" className="bg-paper-raised py-24 md:py-32 border-y border-paper-line">
      <div className="container max-w-content">
        <Reveal>
          <SectionHeading title="Core technologies" note="what I work with" />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {skills.map((group, groupIndex) => (
            <Reveal key={group.group} delay={groupIndex * 0.07}>
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              >
                <h3 className="font-display text-lg text-text-light mb-4">{group.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, itemIndex) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.35, delay: groupIndex * 0.08 + itemIndex * 0.04 }}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className={`font-mono text-xs rounded-md border px-2.5 py-1.5 transition-colors ${
                        groupAccent[group.group] || 'border-paper-line text-text-light'
                      }`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
