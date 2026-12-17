import { ReactElement } from 'react'
import { FaJava, FaNode, FaDatabase, FaMobile } from 'react-icons/fa'
import {
  SiAndroidstudio,
  SiBootstrap,
  SiDart,
  SiFlutter,
  SiHibernate,
  SiJetpackcompose,
  SiKotlin,
  SiLaravel,
  SiPhp,
  SiSpring,
  SiSpringboot,
  SiTypescript,
  SiTailwindcss,
  SiDaisyui,
  SiReact,
  SiGit,
  SiDocker,
  SiFigma,
  SiVite
} from 'react-icons/si'

export const stackIcons: Record<string, (size?: number) => ReactElement> = {
  flutter: (size = 18) => <SiFlutter size={size} aria-hidden='true' />,
  dart: (size = 18) => <SiDart size={size} aria-hidden='true' />,
  kotlin: (size = 18) => <SiKotlin size={size} aria-hidden='true' />,
  'jetpack compose': (size = 18) => <SiJetpackcompose size={size} aria-hidden='true' />,
  'android studio': (size = 18) => <SiAndroidstudio size={size} aria-hidden='true' />,
  react: (size = 18) => <SiReact size={size} aria-hidden='true' />,
  typescript: (size = 18) => <SiTypescript size={size} aria-hidden='true' />,
  tailwindcss: (size = 18) => <SiTailwindcss size={size} aria-hidden='true' />,
  vite: (size = 18) => <SiVite size={size} aria-hidden='true' />,
  daisyui: (size = 18) => <SiDaisyui size={size} aria-hidden='true' />,
  spring: (size = 18) => <SiSpring size={size} aria-hidden='true' />,
  springboot: (size = 18) => <SiSpringboot size={size} aria-hidden='true' />,
  hibernate: (size = 18) => <SiHibernate size={size} aria-hidden='true' />,
  java: (size = 18) => <FaJava size={size} aria-hidden='true' />,
  nodejs: (size = 18) => <FaNode size={size} aria-hidden='true' />,
  'node.js': (size = 18) => <FaNode size={size} aria-hidden='true' />,
  sql: (size = 18) => <FaDatabase size={size} aria-hidden='true' />,
  database: (size = 18) => <FaDatabase size={size} aria-hidden='true' />,
  laravel: (size = 18) => <SiLaravel size={size} aria-hidden='true' />,
  php: (size = 18) => <SiPhp size={size} aria-hidden='true' />,
  bootstrap: (size = 18) => <SiBootstrap size={size} aria-hidden='true' />,
  git: (size = 18) => <SiGit size={size} aria-hidden='true' />,
  docker: (size = 18) => <SiDocker size={size} aria-hidden='true' />,
  figma: (size = 18) => <SiFigma size={size} aria-hidden='true' />,
  mobile: (size = 18) => <FaMobile size={size} aria-hidden='true' />
}

export const getStackIcon = (stackName: string, size = 18): ReactElement | null => {
  const normalized = stackName.toLowerCase().trim()
  const iconRenderer = stackIcons[normalized]
  return iconRenderer ? iconRenderer(size) : null
}
