import type { ReactNode } from 'react'
import type {
  AboutContent,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SkillGroup,
  ContactContent,
} from '@/data/content'

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line/50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[.2em] text-violet">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line bg-panel/70 px-2.5 py-1 font-mono text-[11px] text-muted">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function About({ content }: { content: AboutContent }) {
  return (
    <Section id="about" eyebrow="Profile" title={content.title}>
      <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr]">
        <div className="space-y-5 text-[15px] leading-relaxed text-muted">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="rounded-xl border border-line bg-panel/60 p-6">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-lilac">Focus areas</h3>
          <div className="mt-4"><TagList items={content.focus} /></div>
        </div>
      </div>
    </Section>
  )
}

export function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience" eyebrow="Track record" title="Experience">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
        {items.map((item) => (
          <li key={`${item.company}-${item.period}`} className="relative">
            <span aria-hidden="true" className="absolute -left-[30px] top-2 h-3 w-3 rounded-full border-2 border-ink bg-violet sm:-left-[38px]" />
            <h3 className="font-display text-xl font-semibold">{item.role}</h3>
            <p className="mt-1 font-mono text-xs text-lilac">{item.company} · {item.period}</p>
            {item.location && <p className="mt-1 font-mono text-[11px] text-muted">{item.location}</p>}
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-4"><TagList items={item.tags} /></div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Education({ items }: { items: EducationItem[] }) {
  return (
    <Section id="education" eyebrow="Foundation" title="Education">
      <div className="grid gap-4">
        {items.map((item) => (
          <div key={item.school} className="rounded-xl border border-line bg-panel/60 p-6">
            <h3 className="font-display text-lg font-semibold">{item.degree}</h3>
            <p className="mt-1 font-mono text-xs text-lilac">{item.school}{item.period ? ` · ${item.period}` : ''}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Projects({ items }: { items: ProjectItem[] }) {
  return (
    <Section id="projects" eyebrow="Focus areas" title="Selected Work">
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="group rounded-xl border border-line bg-panel/60 p-6 transition-colors hover:border-violet/60 hover:bg-panel">
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-6"><TagList items={item.tags} /></div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title} className="rounded-xl border border-line bg-panel/60 p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-lilac">{group.title}</h3>
            <div className="mt-4"><TagList items={group.items} /></div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Contact({ content }: { content: ContactContent }) {
  return (
    <Section id="contact" eyebrow="Say hello" title={content.title}>
      <div className="flex flex-col gap-8 rounded-2xl border border-line bg-panel/60 p-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="max-w-xl text-base leading-relaxed text-muted">{content.description}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {content.socialLinks.github && (
              <li>
                <a
                  aria-label={`GitHub profile (${content.socialLinks.github})`}
                  href={`https://github.com/${content.socialLinks.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-violet-deep px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-lilac hover:text-ink"
                >
                  GitHub
                </a>
              </li>
            )}
            {content.socialLinks.linkedin && (
              <li>
                <a
                  aria-label={`LinkedIn profile (${content.socialLinks.linkedin})`}
                  href={`https://linkedin.com/in/${content.socialLinks.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac"
                >
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </Section>
  )
}
