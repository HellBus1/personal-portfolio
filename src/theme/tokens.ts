/**
 * Theme runtime metadata & design tokens.
 * Color CSS custom properties live in `src/index.css` and are consumed by Tailwind utilities.
 */

export type ThemeName = 'myDark' | 'myLight'

export const DEFAULT_THEME: ThemeName = 'myDark'
export const THEME_STORAGE_KEY = 'theme'

export const THEME_META: Record<
  ThemeName,
  { themeColor: string; colorScheme: 'dark' | 'light'; label: string }
> = {
  myDark: {
    themeColor: '#0a0d14',
    colorScheme: 'dark',
    label: 'Dark'
  },
  myLight: {
    themeColor: '#fafaf9',
    colorScheme: 'light',
    label: 'Light'
  }
}

export function isThemeName(value: string | null | undefined): value is ThemeName {
  return value === 'myDark' || value === 'myLight'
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
