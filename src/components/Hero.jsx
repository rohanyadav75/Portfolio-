import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react'
import { profile } from '../data/content'
import rohanPhoto from '../assets/rohan.jpg'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-ink pt-32 pb-24 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* faint grid texture, purely decorative */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#F3F5FA 1px, transparent 1px), linear-gradient(90deg, #F3F5FA 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container max-w-content relative grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <div>
          <p className="font-mono text-sm text-amber mb-5">Frontend Developer, based in {profile.location}</p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] leading-[1.04] text-text-dark">
            {profile.name}
          </h1>
          <p className="font-display italic text-2xl sm:text-3xl text-text-darkmuted mt-3">
            builds interfaces that hold up in production.
          </p>

          <p className="mt-7 max-w-lg text-text-darkmuted leading-relaxed">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink hover:bg-amber-deep transition-colors"
            >
              View my work
              <ArrowRight size={16} />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink-line px-6 py-3 text-sm text-text-dark hover:border-amber hover:text-amber transition-colors"
            >
              <Download size={16} />
              Download résumé
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-text-darkmuted hover:text-amber transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-text-darkmuted hover:text-amber transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-text-darkmuted hover:text-amber transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Profile spotlight */}
        <div className="relative mx-auto w-full max-w-[440px]">
          <div className="portrait-glow absolute -inset-6 rounded-[2.25rem] bg-gradient-to-br from-amber/20 via-teal/10 to-transparent blur-3xl" aria-hidden="true" />
          <div className="portrait-float relative rounded-[2rem] border border-ink-line bg-gradient-to-b from-ink-soft to-ink p-3 shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-text-darkmuted backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              Available for work
            </div>

            <div className="overflow-hidden rounded-[1.5rem] border border-ink-line bg-[#101827]">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" aria-hidden="true" />
                <img
                  src={rohanPhoto}
                  alt={profile.name}
                  className="h-[450px] w-full object-cover object-top scale-[1.12] grayscale-[0.15] contrast-110"
                />
              </div>
            </div>

            {/* <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-ink-line bg-ink/70 p-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-text-darkmuted">Focus</p>
                <p className="mt-2 text-sm font-medium text-text-dark">UI engineering</p>
              </div>
              <div className="rounded-2xl border border-ink-line bg-ink/70 p-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-text-darkmuted">Stack</p>
                <p className="mt-2 text-sm font-medium text-text-dark">React • Redux</p>
              </div>
            </div> */}

            {/* <div className="relative mt-4 overflow-hidden rounded-2xl border border-ink-line bg-ink/70 p-3">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(226,162,59,0.18),transparent_50%)]" aria-hidden="true" />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-text-darkmuted">Developer.jsx</p>
                <div className="mt-3 font-mono text-[11px] leading-6 text-text-dark">
                  <p><span className="text-teal">const</span> <span className="text-amber">developer</span> = {'{'}</p>
                  <p className="pl-4"><span className="text-[#9AB4E8]">name:</span> <span className="text-[#C6E2A0]">"{profile.name}"</span>,</p>
                  <p className="pl-4"><span className="text-[#9AB4E8]">role:</span> <span className="text-[#C6E2A0]">"Frontend Developer"</span>,</p>
                  <p className="pl-4"><span className="text-[#9AB4E8]">stack:</span> [<span className="text-[#C6E2A0]">"React"</span>, <span className="text-[#C6E2A0]">"Redux"</span>, <span className="text-[#C6E2A0]">"Node.js"</span>],</p>
                  <p>{'}'};</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  )
}
