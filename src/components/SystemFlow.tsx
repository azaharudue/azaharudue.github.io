import { Braces, Brain, FileText, LayoutGrid } from 'lucide-react'
import type { Labels } from '@/data/content'

export function SystemFlow({ labels }: { labels: Labels }) {
  const steps = [
    { label: labels.flowInput, Icon: FileText },
    { label: labels.flowProcess, Icon: Brain },
    { label: labels.flowOutput, Icon: Braces },
    { label: labels.flowDelivery, Icon: LayoutGrid },
  ]

  const mobileConnector = 'bottom-[-16px] left-1/2 -translate-x-1/2'
  const rightConnector = 'sm:bottom-auto sm:left-auto sm:right-[-18px] sm:top-1/2 sm:-translate-x-0 sm:-translate-y-1/2'
  const downConnector = 'sm:bottom-[-20px] sm:left-1/2 sm:-translate-x-1/2'
  const wideConnector = 'xl:bottom-auto xl:left-auto xl:right-[-14px] xl:top-1/2 xl:-translate-x-0 xl:-translate-y-1/2'

  return (
    <div className="min-w-0">
      <p className="font-mono text-xs uppercase tracking-[.12em] text-muted sm:tracking-[.2em]">{labels.flowEyebrow}</p>
      <h2 className="mt-3 font-display text-2xl font-semibold">{labels.flowTitle}</h2>
      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:gap-4">
        {steps.map((step, index) => (
          <li key={step.label} className="relative flex min-w-0 flex-col items-center gap-2 rounded-xl border border-line bg-panel/90 p-4 text-center transition-colors hover:border-violet/50 sm:min-h-[104px] xl:justify-center xl:p-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-violet/40 bg-violet/10 text-violet">
              <step.Icon aria-hidden={true} size={18} />
            </span>
            <span className="w-full hyphens-auto break-words font-mono text-xs leading-snug text-text">{step.label}</span>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 font-mono text-sm text-lilac ${mobileConnector} ${index % 2 === 0 ? rightConnector : downConnector} ${wideConnector}`}
              >
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline xl:hidden">{index % 2 === 0 ? '→' : '↓'}</span>
                <span className="hidden xl:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}
