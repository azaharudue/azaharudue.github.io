import { Brain, Code2, ShieldCheck, Workflow } from 'lucide-react'
import type { Capability, HeroContent, Labels } from '@/data/content'
import portrait from '@/assets/portrait.jpg'

const capabilityIcons = {
  workflow: Workflow,
  brain: Brain,
  shield: ShieldCheck,
  code: Code2,
}

function CapabilityMap({ items, eyebrow }: { items: Capability[]; eyebrow: string }) {
  return (
    <div>
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[.2em] text-muted">{eyebrow}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = capabilityIcons[item.icon] ?? Code2
          return (
            <div key={item.title} className="rounded-2xl border border-line bg-panel/90 p-5 shadow-glow">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-violet/40 bg-violet/10 text-violet">
                  <Icon aria-hidden={true} size={18} />
                </span>
                <h3 className="font-display text-base font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function Hero({
  content,
  capabilities,
  labels,
}: {
  content: HeroContent
  capabilities: Capability[]
  labels: Labels
}) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:pb-28 lg:pt-28">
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
            <a href="#experience" className="btn-primary px-5 py-3 text-sm">
              {content.primaryCta}
            </a>
            <a href="#contact" className="rounded-lg border border-line px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac">
              {content.secondaryCta}
            </a>
          </div>
        </div>
        <div className="reveal" style={{ animationDelay: '120ms' }}>
          <CapabilityMap items={capabilities} eyebrow={labels.capabilitiesEyebrow} />
        </div>
      </div>
    </section>
  )
}
