import type { ComponentType } from 'react'
import { Code2 } from 'lucide-react'
import {
  SiAngular,
  SiFastapi,
  SiHibernate,
  SiJavascript,
  SiJenkins,
  SiJunit5,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si'

type IconComponent = ComponentType<{
  size?: number | string
  className?: string
  'aria-hidden'?: boolean
}>

const iconByTech: Record<string, IconComponent> = {
  python: SiPython as IconComponent,
  fastapi: SiFastapi as IconComponent,
  typescript: SiTypescript as IconComponent,
  javascript: SiJavascript as IconComponent,
  java: SiOpenjdk as IconComponent,
  react: SiReact as IconComponent,
  nextjs: SiNextdotjs as IconComponent,
  angular: SiAngular as IconComponent,
  mongodb: SiMongodb as IconComponent,
  mysql: SiMysql as IconComponent,
  springboot: SiSpringboot as IconComponent,
  hibernate: SiHibernate as IconComponent,
  jenkins: SiJenkins as IconComponent,
  junit: SiJunit5 as IconComponent,
}

export function getTechIcon(label: string): IconComponent {
  const key = label.toLowerCase().replace(/[^a-z0-9]/g, '')
  return iconByTech[key] ?? Code2
}
