import type { ReactNode } from 'react'
import { Award, Brain, Mail, ShieldCheck, Workflow } from 'lucide-react'
import { FaLinkedinIn, FaMicrosoft } from 'react-icons/fa'
import { SiAnthropic, SiCredly, SiGithub } from 'react-icons/si'
import { getTechIcon } from '@/lib/techIcons'
import type {
  AboutContent,
  Certification,
  ContactContent,
  EducationItem,
  ExperienceItem,
  Labels,
  ProjectItem,
  ShowcaseProject,
  SkillGroup,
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
      {items.map((item) => {
        const Icon = getTechIcon(item)
        return (
          <li key={item} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-panel/70 px-2.5 py-1 font-mono text-[11px] text-muted">
            <Icon aria-hidden={true} size={12} className="text-violet" />
            {item}
          </li>
        )
      })}
    </ul>
  )
}

export function About({ content, labels }: { content: AboutContent; labels: Labels }) {
  return (
    <Section id="about" eyebrow={labels.aboutEyebrow} title={content.title}>
      <div className="grid gap-10 md:grid-cols-[1.3fr_.7fr]">
        <div className="space-y-5 text-[15px] leading-relaxed text-muted">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="rounded-xl border border-line bg-panel/60 p-6">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-lilac">{labels.aboutFocusTitle}</h3>
          <div className="mt-4"><TagList items={content.focus} /></div>
        </div>
      </div>
    </Section>
  )
}

export function Experience({ items, labels }: { items: ExperienceItem[]; labels: Labels }) {
  return (
    <Section id="experience" eyebrow={labels.experienceEyebrow} title={labels.experienceTitle}>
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

export function Education({ items, labels }: { items: EducationItem[]; labels: Labels }) {
  return (
    <Section id="education" eyebrow={labels.educationEyebrow} title={labels.educationTitle}>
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

const certificationIcons = {
  microsoft: FaMicrosoft,
  anthropic: SiAnthropic,
  credly: SiCredly,
  award: Award,
}

export function Certifications({ items, labels }: { items: Certification[]; labels: Labels }) {
  return (
    <Section id="certifications" eyebrow={labels.certificationsEyebrow} title={labels.certificationsTitle}>
      <div className="grid gap-5 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = certificationIcons[item.icon] ?? Award
          return (
            <article key={item.url} className="flex items-start gap-4 rounded-xl border border-line bg-panel/60 p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-panel text-violet">
                <Icon aria-hidden={true} size={20} />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold">{item.title}</h3>
                {item.issuer && <p className="mt-1 font-mono text-[11px] text-muted">{item.issuer}</p>}
                <a
                  aria-label={`${labels.verifyLabel} ${item.title}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-lilac underline hover:text-violet"
                >
                  {labels.verifyLabel} ↗
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function Projects({ items, labels }: { items: ProjectItem[]; labels: Labels }) {
  return (
    <Section id="projects" eyebrow={labels.projectsEyebrow} title={labels.projectsTitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="rounded-xl border border-line bg-panel/60 p-6 transition-colors hover:border-violet/60 hover:bg-panel">
            <h3 className="font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-6"><TagList items={item.tags} /></div>
          </article>
        ))}
      </div>
    </Section>
  )
}

const showcaseIcons = {
  workflow: Workflow,
  shield: ShieldCheck,
  brain: Brain,
}

export function ProjectShowcase({ items, labels }: { items: ShowcaseProject[]; labels: Labels }) {
  return (
    <Section id="project-showcase" eyebrow={labels.projectsShowcaseEyebrow} title={labels.projectsShowcaseTitle}>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => {
          const Icon = showcaseIcons[item.icon] ?? Brain
          return (
            <article key={item.title} className="rounded-xl border border-line bg-panel/60 p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-panel text-violet">
                  <Icon aria-hidden={true} size={20} />
                </span>
                <span className="rounded-md border border-violet/40 bg-violet/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-lilac">
                  {item.status}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
              <div className="mt-6"><TagList items={item.tags} /></div>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] text-lilac underline hover:text-violet"
                >
                  {labels.viewProjectLabel} ↗
                </a>
              )}
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function Skills({ groups, labels }: { groups: SkillGroup[]; labels: Labels }) {
  return (
    <Section id="skills" eyebrow={labels.skillsEyebrow} title={labels.skillsTitle}>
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

export function Contact({ content, labels }: { content: ContactContent; labels: Labels }) {
  return (
    <Section id="contact" eyebrow={labels.contactEyebrow} title={content.title}>
      <div className="flex flex-col gap-8 rounded-2xl border border-line bg-panel/60 p-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="max-w-xl text-base leading-relaxed text-muted">{content.description}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            <li>
              <a
                aria-label={`${labels.emailLabel} (${content.email})`}
                href={`mailto:${content.email}`}
                className="btn-primary inline-flex items-center gap-2 px-4 py-2 text-sm"
              >
                <Mail aria-hidden={true} size={16} />
                {labels.emailLabel}
              </a>
            </li>
            {content.socialLinks.github && (
              <li>
                <a
                  aria-label={`GitHub profile (${content.socialLinks.github})`}
                  href={`https://github.com/${content.socialLinks.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac"
                >
                  <SiGithub aria-hidden={true} size={16} />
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
                  className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-lilac hover:text-lilac"
                >
                  <FaLinkedinIn aria-hidden={true} size={16} />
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
