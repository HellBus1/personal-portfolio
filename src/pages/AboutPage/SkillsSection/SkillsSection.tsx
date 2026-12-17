import { getStackIcon } from '@/theme'

interface SkillItem {
  name: string
  iconKey: string
}

interface SkillCategory {
  title: string
  skills: SkillItem[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Backend & Data',
    skills: [
      { name: 'Java', iconKey: 'java' },
      { name: 'Spring Boot', iconKey: 'springboot' },
      { name: 'JPA / Hibernate', iconKey: 'hibernate' },
      { name: 'SQL & Databases', iconKey: 'sql' },
      { name: 'Node.js', iconKey: 'node.js' }
    ]
  },
  {
    title: 'Frontend & Web',
    skills: [
      { name: 'React', iconKey: 'react' },
      { name: 'TypeScript', iconKey: 'typescript' },
      { name: 'Tailwind CSS', iconKey: 'tailwindcss' },
      { name: 'Vite', iconKey: 'vite' }
    ]
  },
  {
    title: 'Mobile Development',
    skills: [
      { name: 'Kotlin', iconKey: 'kotlin' },
      { name: 'Jetpack Compose', iconKey: 'jetpack compose' },
      { name: 'Flutter', iconKey: 'flutter' },
      { name: 'Dart', iconKey: 'dart' }
    ]
  },
  {
    title: 'Tooling & Delivery',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'Docker', iconKey: 'docker' },
      { name: 'Figma', iconKey: 'figma' }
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
              {category.skills.map((skill) => {
                const icon = getStackIcon(skill.iconKey, 15)
                return (
                  <li key={skill.name} className='tag-pill'>
                    {icon && <span className='text-primary'>{icon}</span>}
                    <span>{skill.name}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SkillsSection
