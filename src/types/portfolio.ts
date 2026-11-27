export type ThemeMode = 'dark' | 'light'

export type AccentPreset = 'aqua' | 'cobalt' | 'amber' | 'emerald'

export type SemanticTone =
  | 'cyan'
  | 'violet'
  | 'emerald'
  | 'rose'
  | 'amber'
  | 'teal'

export interface JourneyChapter {
  id: string
  index: string
  period: string
  title: string
  subtitle: string
  narrative: string
  focusAreas: string[]
  tone: SemanticTone
}

export interface ExpertiseItem {
  id: string
  index: string
  title: string
  summary: string
  capabilities: string[]
  gridClass: string
  tone: SemanticTone
  visualType: 'code' | 'api' | 'db' | 'design' | 'ai' | 'architecture'
  iconName:
    | 'Layout'
    | 'Server'
    | 'Database'
    | 'Figma'
    | 'Sparkles'
    | 'Layers'
}

export interface TechStackItem {
  name: string
  category: string
  tone: SemanticTone
  logo: string
}

export interface ExperienceResponsibility {
  id: string
  title: string
  detail: string
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  status: string
  location: string
  focusArea?: string
  summary: string
  responsibilities: ExperienceResponsibility[]
  technologies: string[]
}

export interface AchievementItem {
  id: string
  title: string
  context: string
  detail: string
  tone: SemanticTone
}

export type ProjectCategory = 'all' | 'fullstack-ai' | 'frontend' | 'games'

export interface ProjectItem {
  id: number
  title: string
  category: Exclude<ProjectCategory, 'all'>
  layoutVariant: 'hero' | 'wide' | 'standard'
  tone: SemanticTone
  shortDescription: string
  fullDescription: string
  technologies: string[]
  contribution: string
  imageUrl: string
  demoLink: string
  githubLink?: string
  demoCredentials?: {
    username: string
    password: string
  }
  architectureNotes: string[]
}

export interface GitHubRepoItem {
  id: string
  name: string
  title: string
  stack: string[]
  tone: SemanticTone
  description: string
  repoUrl: string
  category: string
}

export interface CertificateItem {
  id: number
  title: string
  issuer: string
  credentialId: string
  category: string
  tone: SemanticTone
  certificateLink: string
  imageUrl: string
  skillsCovered: string[]
}

export interface ApproachStep {
  id: string
  index: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
  tone: SemanticTone
}

export type ServiceCategory = 'all' | 'web' | 'fullstack' | 'design-ai'

export interface ServiceItem {
  id: string
  index: string
  category: Exclude<ServiceCategory, 'all'>
  title: string
  tagline: string
  description: string
  deliverables: string[]
  idealFor: string
  tone: SemanticTone
  iconName: 'Globe' | 'Layers' | 'Palette' | 'Server' | 'Cpu' | 'Gauge'
}
