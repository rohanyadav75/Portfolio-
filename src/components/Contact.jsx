import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react'
import { profile } from '../data/content'
import Reveal from './Reveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name || 'N/A'} (${form.email || 'no email provided'})`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="bg-ink py-24 md:py-32">
      <div className="container max-w-content">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] leading-tight text-text-dark mb-14">
            Let&rsquo;s connect
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14">
          <Reveal delay={0.08}>
            <div>
              <p className="font-display text-2xl text-text-dark">{profile.name}</p>
              <p className="text-text-darkmuted mt-1">{profile.role}</p>

              <ul className="mt-8 space-y-4">
                {[
                  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                  { icon: Phone, label: profile.phone, href: `tel:${profile.phoneHref}` },
                  { icon: MapPin, label: profile.location, href: null },
                  { icon: Linkedin, label: profile.linkedinLabel, href: profile.linkedin },
                  { icon: Github, label: profile.githubLabel, href: profile.github },
                ].map(({ icon: Icon, label, href }, index) => (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <Icon size={17} className="text-amber shrink-0" />
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-text-darkmuted hover:text-text-dark transition-colors text-sm">
                        {label}
                      </a>
                    ) : (
                      <span className="text-text-darkmuted text-sm">{label}</span>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-text-darkmuted mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-lg bg-ink-soft border border-ink-line px-4 py-3 text-sm text-text-dark placeholder:text-text-darkmuted/60 focus:border-amber outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-text-darkmuted mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-lg bg-ink-soft border border-ink-line px-4 py-3 text-sm text-text-dark placeholder:text-text-darkmuted/60 focus:border-amber outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-text-darkmuted mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What would you like to build?"
                  className="w-full rounded-lg bg-ink-soft border border-ink-line px-4 py-3 text-sm text-text-dark placeholder:text-text-darkmuted/60 focus:border-amber outline-none transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink hover:bg-amber-deep transition-colors"
              >
                Send message
                <Send size={15} />
              </motion.button>
              <p className="text-xs text-text-darkmuted/70">
                Opens your email client with this message addressed to {profile.email}.
              </p>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
