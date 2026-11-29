import type { HeroContent, Labels } from '@/data/content'
import portrait from '@/assets/portrait.jpg'
import { SystemFlow } from './SystemFlow'

export function Hero({ content, labels }: { content: HeroContent; labels: Labels }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl min-w-0 items-center gap-14 px-5 pb-20 pt-20 sm:px-8 xl:grid-cols-[1fr_1.1fr] xl:pb-28 xl:pt-28">
        <div className="reveal min-w-0">
          <div className="mb-6 flex items-center gap-4">
            <div className="relative shrink-0">
              <div aria-hidden="true" className="absolute -inset-1 rounded-[1.15rem] bg-gradient-to-br from-violet to-cyan opacity-50 blur-[6px]" />
              <div className="relative rounded-2xl border-2 border-violet/50 bg-panel p-1 shadow-glow">
                <img
                  src={portrait}
                  alt={`Portrait of ${content.name}`}
                  className="h-16 w-16 rounded-xl object-cover sm:h-20 sm:w-20"
                />
              </div>
            </div>
            <p className="min-w-0 hyphens-auto break-words font-mono text-xs uppercase tracking-[.12em] text-lilac sm:tracking-[.2em]">
              {content.eyebrow}
            </p>
          </div>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {content.name}
          </h1>
          <p className="mt-5 font-display text-xl text-muted sm:text-2xl">
            {content.role} <span aria-hidden="true" className="text-violet">/</span> {content.company}
          </p>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {content.tagline}
          </p>
          <p className="mt-4 font-mono text-xs text-muted">{content.location}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#experience" className="btn-primary px-5 py-3 text-sm">
              {content.primaryCta}
            </a>
            <a href="#contact" className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac">
              {content.secondaryCta}
            </a>
          </div>
        </div>
        <div className="reveal min-w-0" style={{ animationDelay: '120ms' }}>
          <SystemFlow labels={labels} />
        </div>
      </div>
    </section>
  )
}
