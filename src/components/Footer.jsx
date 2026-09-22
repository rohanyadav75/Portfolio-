import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-line py-8">
      <div className="container max-w-content flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm text-text-dark">{profile.name}</p>
          <p className="text-xs text-text-darkmuted mt-0.5">{profile.role} · Built with React &amp; Tailwind CSS</p>
        </div>

        <div className="flex items-center gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-text-darkmuted hover:text-amber transition-colors">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-text-darkmuted hover:text-amber transition-colors">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-text-darkmuted hover:text-amber transition-colors">
            <Mail size={18} />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="ml-2 flex items-center justify-center h-9 w-9 rounded-full border border-ink-line text-text-darkmuted hover:text-amber hover:border-amber transition-colors"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
