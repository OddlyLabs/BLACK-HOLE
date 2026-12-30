// Build just the observatory. Leave unrelated HTML and assets in dist alone.
import { build } from 'vite'
import { fileURLToPath } from 'node:url'
import { readFile, writeFile } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const path = (name) => fileURLToPath(new URL(name, root))
const standalone = process.argv.includes('--standalone')
const entry = standalone ? 'index.html' : 'observatory.html'
const notices = await Promise.all(
  [standalone ? 'LICENSE' : 'LICENSE.observatory', 'THREE-LICENSE.txt'].map((file) =>
    readFile(path(file), 'utf8'),
  ),
)
await build({
  configFile: false,
  root: path('.'),
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'observatory-notices',
      generateBundle(_, bundle) {
        for (const item of Object.values(bundle)) {
          if (item.type === 'chunk') item.code = '/*!\n' + notices.join('\n') + '\n*/\n' + item.code
        }
      },
    },
  ],
  build: {
    emptyOutDir: false,
    assetsInlineLimit: 0,
    rolldownOptions: { input: path(entry) },
  },
})
const read = (name) => readFile(path('dist/' + name), 'utf8')
let html = await read(entry)
const css = html.match(/<link rel="stylesheet"[^>]*href="[.][/]([^"]+)"[^>]*>/)
const script = html.match(/<script type="module"[^>]*src="[.][/]([^"]+)"[^>]*><[/]script>/)
const icon = html.match(/href="[.][/]([^"]+[.]svg)"/)
if (!css || !script || !icon) throw Error('Missing production resource')
const favicon = 'data:image/svg+xml;base64,' + Buffer.from(await read(icon[1])).toString('base64')
const js = (await read(script[1])).replaceAll('</script', '<\\/script')
if (!notices.every((license) => js.includes(license))) throw Error('Missing license notice')
const styles = await read(css[1])
html = html
  .replace(css[0], () => '<style>' + styles + '</style>')
  .replace(script[0], () => '<script type="module">' + js + '</script>')
  .replace(icon[0], () => 'href="' + favicon + '"')
await writeFile(path('dist/black-hole.html'), html)
