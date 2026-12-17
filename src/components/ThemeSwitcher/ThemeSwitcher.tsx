import { useEffect, useState } from 'react'
import { IoSunnyOutline, IoMoonOutline } from 'react-icons/io5'
import {
  applyThemeToDocument,
  DEFAULT_THEME,
  isThemeName,
  persistTheme,
  resolveClientTheme,
  THEME_STORAGE_KEY,
  ThemeName
} from '@/theme/tokens'

const ThemeSwitcher = () => {
  // Always initialize identically to SSR so React hydration never mismatches
  const [theme, setTheme] = useState<ThemeName>(DEFAULT_THEME)

  useEffect(() => {
    const resolved = resolveClientTheme()
    setTheme(resolved)
    applyThemeToDocument(resolved)

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) return
      if (isThemeName(event.newValue)) {
        setTheme(event.newValue)
        applyThemeToDocument(event.newValue)
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleTheme = () => {
    const next: ThemeName = theme === 'myDark' ? 'myLight' : 'myDark'
    setTheme(next)
    applyThemeToDocument(next)
    persistTheme(next)
  }

  const isDark = theme === 'myDark'

  return (
    <button
      type='button'
      onClick={toggleTheme}
      className='flex items-center justify-center w-9 h-9 rounded-lg border border-base-content/15 bg-base-200/60 hover:bg-base-200 text-neutral-content hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? (
        <IoSunnyOutline size={18} aria-hidden='true' />
      ) : (
        <IoMoonOutline size={18} aria-hidden='true' />
      )}
    </button>
  )
}

export default ThemeSwitcher
