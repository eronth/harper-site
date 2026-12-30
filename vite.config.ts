import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages has no file for routes like /game-cove, and serves 404.html when it can't
// find one. Making that a copy of the app lets links and refreshes land on the right page.
function githubPagesFallback(): Plugin {
  return {
    name: 'github-pages-fallback',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      if (page?.type !== 'asset') this.error('index.html is missing, so 404.html cannot be made')
      this.emitFile({ type: 'asset', fileName: '404.html', source: page.source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/' : '/',
  plugins: [react(), githubPagesFallback()],
}))
