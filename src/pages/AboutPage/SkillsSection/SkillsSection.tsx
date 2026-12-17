import { ReactElement } from 'react'
import {
  SiDart,
  SiDocker,
  SiFigma,
  SiFlutter,
  SiGit,
  SiHibernate,
  SiJetpackcompose,
  SiKotlin,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVite
} from 'react-icons/si'
import { FaDatabase, FaJava, FaNode } from 'react-icons/fa'

interface SkillItem {
  name: string
  icon: ReactElement
}

interface SkillCategory {
  title: string
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Backend & Data',
    skills: [
      { name: 'Java', icon: <FaJava size={15} aria-hidden='true' /> },
      { name: 'Spring Boot', icon: <SiSpringboot size={15} aria-hidden='true' /> },
      { name: 'JPA / Hibernate', icon: <SiHibernate size={15} aria-hidden='true' /> },
      { name: 'SQL & Databases', icon: <FaDatabase size={14} aria-hidden='true' /> },
      { name: 'Node.js', icon: <FaNode size={16} aria-hidden='true' /> }
    ]
  },
  {
    title: 'Frontend & Web',
    skills: [
      { name: 'React', icon: <SiReact size={15} aria-hidden='true' /> },
      { name: 'TypeScript', icon: <SiTypescript size={14} aria-hidden='true' /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={15} aria-hidden='true' /> },
      { name: 'Vite', icon: <SiVite size={15} aria-hidden='true' /> }
    ]
  },
  {
    title: 'Mobile Development',
    skills: [
      { name: 'Kotlin', icon: <SiKotlin size={14} aria-hidden='true' /> },
      { name: 'Jetpack Compose', icon: <SiJetpackcompose size={15} aria-hidden='true' /> },
      { name: 'Flutter', icon: <SiFlutter size={14} aria-hidden='true' /> },
      { name: 'Dart', icon: <SiDart size={14} aria-hidden='true' /> }
    ]
  },
  {
    title: 'Tooling & Delivery',
    skills: [
      { name: 'Git', icon: <SiGit size={15} aria-hidden='true' /> },
      { name: 'Docker', icon: <SiDocker size={15} aria-hidden='true' /> },
      { name: 'Figma', icon: <SiFigma size={14} aria-hidden='true' /> }
    ]
  }
]

const SkillsSection = () => {
  return (
    <section
      aria-labelledby='about-skills-heading'
      className='pt-10 border-t border-base-content/15'
    >
      <div className='mb-6'>
        <span className='text-xs font-semibold tracking-wider text-primary uppercase mb-1 block'>
          Capabilities
        </span>
        <h2
          id='about-skills-heading'
          className='text-2xl sm:text-3xl font-bold font-display text-neutral-content tracking-tight'
        >
          Skills &amp; Technologies
        </h2>
      </div>

      <div className='grid gap-6 sm:grid-cols-2'>
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.title}
            className='p-5 rounded-xl bg-base-200/70 border border-base-content/15'
          >
            <h3 className='font-bold text-sm uppercase tracking-wider text-neutral-content mb-3.5'>
              {category.title}
            </h3>

            <ul className='flex flex-wrap gap-2'>
              {category.skills.map((skill) => (
                <li key={skill.name} className='tag-pill'>
                  <span className='text-primary'>{skill.icon}</span>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
