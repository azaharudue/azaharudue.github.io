import type { ReactNode } from 'react'
import { Award, Brain, Code2, Mail, MapPin, ShieldCheck, Workflow } from 'lucide-react'
import { FaLinkedinIn, FaMicrosoft } from 'react-icons/fa'
import { SiAnthropic, SiCredly, SiGithub } from 'react-icons/si'
import { getTechIcon } from '@/lib/techIcons'
import type {
  AboutContent,
  Capability,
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
        <p className="font-mono text-xs uppercase tracking-[.12em] text-violet sm:tracking-[.2em]">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.filter((item) => item.trim().length > 0).map((item) => {
        const Icon = getTechIcon(item)
        return (
          <li key={item} className="inline-flex min-w-0 items-center gap-1.5 rounded-md border border-line bg-panel/70 px-2.5 py-1 font-mono text-xs text-muted">
            <Icon aria-hidden={true} size={12} className="shrink-0 text-violet" />
            <span className="hyphens-auto break-words">{item}</span>
          </li>
        )
      })}
    </ul>
  )
}

function TechTileList({ items }: { items: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {items.filter((item) => item.trim().length > 0).map((item) => {
        const Icon = getTechIcon(item)
        return (
          <li key={item} className="flex min-h-[94px] min-w-0 flex-col items-center justify-center gap-2 rounded-lg border border-line bg-panel/70 px-2 py-3 text-center transition-colors hover:border-violet/50">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-violet/30 bg-violet/10 text-violet">
              <Icon aria-hidden={true} size={22} />
            </span>
            <span className="w-full hyphens-auto break-words font-mono text-xs leading-snug text-text">{item}</span>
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
        <div className="min-w-0 space-y-5 text-[15px] leading-relaxed text-muted">
          {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="min-w-0 rounded-xl border border-line bg-panel/60 p-6">
          <h3 className="font-mono text-[11px] uppercase tracking-widest text-lilac">{labels.aboutFocusTitle}</h3>
          <div className="mt-4"><TagList items={content.focus} /></div>
        </div>
      </div>
    </Section>
  )
}

const capabilityIcons = {
  workflow: Workflow,
  brain: Brain,
  shield: ShieldCheck,
  code: Code2,
}

export function Capabilities({ items, labels }: { items: Capability[]; labels: Labels }) {
  return (
    <Section id="capabilities" eyebrow={labels.capabilitiesEyebrow} title={labels.capabilitiesTitle}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = capabilityIcons[item.icon] ?? Workflow
          return (
            <article key={item.title} className="flex h-full min-w-0 flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/60 hover:bg-panel sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                <Icon aria-hidden={true} size={24} />
              </span>
              <h3 className="mt-5 hyphens-auto break-words font-display text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-3 hyphens-auto break-words text-sm leading-relaxed text-muted">{item.description}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}

export function Experience({ items, labels }: { items: ExperienceItem[]; labels: Labels }) {
  return (
    <Section id="experience" eyebrow={labels.experienceEyebrow} title={labels.experienceTitle}>
      <ol className="relative ml-1 space-y-6 border-l border-line pl-6 sm:ml-2 sm:space-y-8 sm:pl-8">
        {items.map((item) => (
          <li key={`${item.company}-${item.period}`} className="relative min-w-0">
            <span aria-hidden="true" className="absolute -left-[32px] top-5 grid h-4 w-4 place-items-center rounded-full border-2 border-violet bg-ink ring-4 ring-ink sm:-left-[40px]">
              <span className="h-1.5 w-1.5 rounded-full bg-violet" />
            </span>
            <article className="h-full rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/50 hover:bg-panel sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <h3 className="break-words font-display text-xl font-semibold leading-snug">{item.role}</h3>
                  <p className="mt-1 break-words font-mono text-xs text-lilac">{item.company}</p>
                </div>
                <span className="w-fit max-w-full shrink-0 hyphens-auto break-words rounded-md border border-violet/30 bg-violet/10 px-2.5 py-1 font-mono text-xs leading-snug text-lilac">
                  {item.period}
                </span>
              </div>
              {item.location && (
                <p className="mt-3 flex items-start gap-1.5 font-mono text-xs text-muted">
                  <MapPin aria-hidden={true} size={12} className="mt-0.5 shrink-0 text-violet" />
                  <span className="break-words">{item.location}</span>
                </p>
              )}
              <p className="mt-4 max-w-3xl break-words text-sm leading-relaxed text-muted">{item.description}</p>
              <div className="mt-4"><TagList items={item.tags} /></div>
            </article>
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
          <div key={item.school} className="min-w-0 rounded-xl border border-line bg-panel/60 p-6">
            <h3 className="break-words font-display text-lg font-semibold">{item.degree}</h3>
            <p className="mt-1 break-words font-mono text-xs text-lilac">{item.school}{item.period ? ` · ${item.period}` : ''}</p>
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
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = certificationIcons[item.icon] ?? Award
          return (
            <article key={item.url} className="flex h-full min-w-0 flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/60 hover:bg-panel sm:p-6">
              <div className="flex min-w-0 items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                  <Icon aria-hidden={true} size={28} />
                </span>
                <div className="min-w-0">
                  {item.issuer && <p className="font-mono text-xs uppercase tracking-widest text-lilac">{item.issuer}</p>}
                  <h3 className="mt-1 break-words font-display text-base font-semibold leading-snug">{item.title}</h3>
                </div>
              </div>
              <a
                aria-label={`${labels.verifyLabel} ${item.title}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex w-fit hyphens-auto break-words pt-5 font-mono text-xs text-lilac underline hover:text-violet"
              >
                {labels.verifyLabel} ↗
              </a>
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="flex h-full min-w-0 flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/60 hover:bg-panel sm:p-6">
            <h3 className="hyphens-auto break-words font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 hyphens-auto break-words text-sm leading-relaxed text-muted">{item.description}</p>
            <div className="mt-auto pt-6"><TagList items={item.tags} /></div>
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

function ProjectMockup({ variant }: { variant: ShowcaseProject['icon'] }) {
  return (
    <div data-testid="project-mockup" aria-hidden="true" className="mt-5 min-h-[92px] overflow-hidden rounded-lg border border-line bg-panel p-3">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-violet/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-violet/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-violet/20" />
      </div>
      {variant === 'workflow' && (
        <div className="space-y-2">
          <div className="h-1.5 w-3/4 rounded-full bg-line" />
          <div className="h-1.5 w-full rounded-full bg-line" />
          <div className="h-1.5 w-5/6 rounded-full bg-violet/40" />
          <div className="h-1.5 w-2/3 rounded-full bg-line" />
          <div className="h-1.5 w-1/2 rounded-full bg-line" />
        </div>
      )}
      {variant === 'shield' && (
        <div className="space-y-2">
          <div className="flex justify-start"><span className="h-6 w-2/3 rounded-lg rounded-bl-sm bg-panel-2" /></div>
          <div className="flex justify-end"><span className="h-6 w-1/2 rounded-lg rounded-br-sm bg-violet/15" /></div>
          <div className="flex justify-start gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-violet/40" />
            <span className="h-1.5 w-2/5 rounded-full bg-line" />
          </div>
        </div>
      )}
      {variant === 'brain' && (
        <div className="flex h-10 items-center justify-center gap-1">
          {[12, 22, 30, 18, 36, 24, 14, 32, 20, 28, 16, 10].map((height, index) => (
            <span key={index} className="w-1.5 shrink-0 rounded-full bg-violet/60" style={{ height }} />
          ))}
        </div>
      )}
    </div>
  )
}

export function ProjectShowcase({ items, labels }: { items: ShowcaseProject[]; labels: Labels }) {
  return (
    <Section id="project-showcase" eyebrow={labels.projectsShowcaseEyebrow} title={labels.projectsShowcaseTitle}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => {
          const Icon = showcaseIcons[item.icon] ?? Brain
          return (
            <article key={item.title} className="flex h-full min-w-0 flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/60 hover:bg-panel sm:p-6">
              <div className="flex min-w-0 items-center justify-between gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-panel text-violet">
                  <Icon aria-hidden={true} size={20} />
                </span>
                <span className="shrink-0 rounded-md border border-violet/40 bg-violet/10 px-2 py-1 font-mono text-xs uppercase tracking-wider text-lilac">
                  {item.status}
                </span>
              </div>
              <ProjectMockup variant={item.icon} />
              <h3 className="mt-5 hyphens-auto break-words font-display text-lg font-semibold leading-snug">{item.title}</h3>
              <p className="mt-3 hyphens-auto break-words text-sm leading-relaxed text-muted">{item.description}</p>
              <div className="mt-auto pt-6">
                <TagList items={item.tags} />
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit hyphens-auto break-words items-center gap-1 font-mono text-xs text-lilac underline hover:text-violet"
                  >
                    {labels.viewProjectLabel} ↗
                  </a>
                )}
              </div>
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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <article key={group.title} className="flex h-full min-w-0 flex-col rounded-xl border border-line bg-panel/60 p-5 transition-colors hover:border-violet/50 hover:bg-panel sm:p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-lilac">{group.title}</h3>
            <div className="mt-4"><TechTileList items={group.items} /></div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Contact({ content, labels }: { content: ContactContent; labels: Labels }) {
  return (
    <Section id="contact" eyebrow={labels.contactEyebrow} title={content.title}>
      <div className="flex flex-col gap-8 rounded-2xl border border-line bg-panel/60 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="min-w-0">
          <p className="max-w-xl break-words text-base leading-relaxed text-muted">{content.description}</p>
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
