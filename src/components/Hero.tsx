import type { HeroContent } from '@/data/content'
import portrait from '@/assets/portrait.jpg'

const pipelineSteps = ['ingest.doc', 'extract.fields', 'api.response']

function PipelineVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2rem] bg-violet/12 blur-3xl" />
      <div className="relative rounded-2xl border border-line bg-panel/90 p-5 shadow-glow backdrop-blur">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[.2em] text-muted">pipeline / document intelligence</span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-cyan">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> ACTIVE
          </span>
        </div>
        <ol className="space-y-3 pt-5">
          {pipelineSteps.map((step, index) => (
            <li key={step}>
              <div className="flex items-center gap-3 rounded-xl border border-line bg-panel-2 px-4 py-3">
                <span className="font-mono text-[10px] text-lilac">0{index + 1}</span>
                <span className="font-mono text-xs text-text">{step}</span>
                <span className="ml-auto h-1 w-12 rounded-full bg-gradient-to-r from-violet to-cyan opacity-80" />
              </div>
              {index < pipelineSteps.length - 1 && (
                <div className="mx-auto h-4 w-px bg-gradient-to-b from-violet to-cyan" />
              )}
            </li>
          ))}
        </ol>
        <p className="mt-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-widest text-muted">
          raw → structured → useful
        </p>
      </div>
    </div>
  )
}

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.15fr_.85fr] lg:pb-28 lg:pt-28">
        <div className="reveal">
          <div className="mb-6 flex items-center gap-4">
            <img
              src={portrait}
              alt={`Portrait of ${content.name}`}
              className="h-16 w-16 shrink-0 rounded-2xl border border-violet/50 object-cover shadow-glow sm:h-20 sm:w-20"
            />
            <p className="font-mono text-[11px] uppercase tracking-[.2em] text-lilac">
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
            <a href="#experience" className="rounded-lg bg-violet-deep px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-lilac hover:text-ink">
              {content.primaryCta}
            </a>
            <a href="#contact" className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac">
              {content.secondaryCta}
            </a>
          </div>
        </div>
        <div className="reveal" style={{ animationDelay: '120ms' }}>
          <PipelineVisual />
        </div>
      </div>
    </section>
  )
}
