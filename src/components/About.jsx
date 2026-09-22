import { motion } from 'framer-motion'
import { about } from '../data/content'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="bg-paper py-24 md:py-32">
      <div className="container max-w-content">
        <Reveal>
          <SectionHeading title="About" note="who I am" />
        </Reveal>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20">
          <Reveal className="space-y-6" delay={0.08}>
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="text-lg leading-relaxed text-text-muted"
              >
                {p}
              </motion.p>
            ))}
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="border-t border-paper-line divide-y divide-paper-line">
              {about.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="flex items-center justify-between py-4"
                >
                  <dt className="text-text-muted text-sm">{stat.label}</dt>
                  <dd className="font-mono text-text-light text-sm">{stat.value}</dd>
                </motion.div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
