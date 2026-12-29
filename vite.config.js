import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { color, cssVariables, theme } from './design-system/tokens.mjs'

const css = (block) =>
  Object.entries(block)
    .map(([key, value]) => (typeof value === 'object' ? `${key}{${css(value)}}` : `${key}:${value};`))
    .join('')

/**
 * Writes the design system's custom properties into the page's <head> at build
 * time, so the first paint already has them. Dark is the default; the light
 * theme, which the poster's sun button switches to, only lists what differs.
 */
function designTokens() {
  const dark = cssVariables('dark')
  const light = Object.fromEntries(
    Object.entries(theme('light').cssVariables()[':root']).filter(([key, value]) => dark[':root'][key] !== value),
  )
  return {
    name: 'design-tokens',
    transformIndexHtml: () => [
      { tag: 'style', children: css(dark) + css({ ':root[data-theme="light"]': light }), injectTo: 'head-prepend' },
      { tag: 'meta', attrs: { name: 'theme-color', content: color.background }, injectTo: 'head' },
    ],
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), designTokens()],
  base: '/life_in_weeks_app/',
})
