import { CreatedAt } from './createdAt'

export interface Project {
  id: string
  name: string
  shortDescription: string
  banner: string
  bannerWidth: number
  bannerHeight: number
  project_link: string
  path: string
  createdAt: CreatedAt
  stacks: string[]
  featured: boolean
  hasCaseStudy: boolean
  year: string
  platform: 'web' | 'android' | 'ios'
  externalLabel: string
  highlight?: string
}

export function getCaseStudyPath(projectId: string): string {
  return `/projects/${projectId}`
}

export function getFlagshipProjects(projects: Project[]): Project[] {
  return projects.filter((project) => project.hasCaseStudy && project.featured)
}

export function getCaseStudyProjects(projects: Project[]): Project[] {
  return projects.filter((project) => project.hasCaseStudy)
}

export function getLightweightProjects(projects: Project[]): Project[] {
  return projects.filter((project) => !project.hasCaseStudy)
}
