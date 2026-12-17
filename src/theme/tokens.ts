/**
 * Theme runtime metadata & DOM/storage helpers.
 * Color CSS custom properties live in `src/index.css` and are consumed by Tailwind utilities.
 */

export type ThemeName = 'myDark' | 'myLight'

export const DEFAULT_THEME: ThemeName = 'myDark'
export const THEME_STORAGE_KEY = 'theme'

export const THEME_META: Record<ThemeName, { themeColor: string; colorScheme: 'dark' | 'light' }> =
  {
    myDark: {
      themeColor: '#0a0d14',
      colorScheme: 'dark'
    },
    myLight: {
      themeColor: '#fafaf9',
      colorScheme: 'light'
    }
  }

export function isThemeName(value: string | null | undefined): value is ThemeName {
  return value === 'myDark' || value === 'myLight'
}

export function resolveClientTheme(): ThemeName {
  if (typeof window === 'undefined') return DEFAULT_THEME

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (isThemeName(stored)) return stored
  } catch {
    // Storage access may be blocked in restricted browsing modes
  }

  const applied = document.documentElement.getAttribute('data-theme')
  if (isThemeName(applied)) return applied

  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'myLight'
  }

  return DEFAULT_THEME
}

export function applyThemeToDocument(theme: ThemeName): void {
  if (typeof document === 'undefined') return
  const meta = THEME_META[theme]
  document.documentElement.setAttribute('data-theme', theme)

  const themeColorMeta = document.querySelector('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', meta.themeColor)
  }

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]')
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute('content', meta.colorScheme)
  }
}

export function persistTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Theme is already applied to DOM even when storage is unavailable
  }
}
