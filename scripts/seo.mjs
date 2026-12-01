import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { projects } from '../src/data/portfolio.ts'

const template = await readFile('dist/index.html', 'utf8')
const configuredUrl = process.env.YR_SITE_URL
const siteUrl = configuredUrl ? new URL(configuredUrl) : null
if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.href !== siteUrl.origin + '/')) {
  throw new Error('YR_SITE_URL must be an HTTPS origin with no path, query or fragment.')
}
const escape = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const routes = [{ path: '/', html: template }, ...projects.map(project => {
  const title = escape(project.title + ' | YR Analytics')
  const description = escape(project.summary)
  return {
    path: '/projects/' + project.slug,
    html: template.replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/, (_, start) => start + description)
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, start) => start + title),
  }
})]
for (const route of routes) {
  const file = route.path === '/' ? 'dist/index.html' : 'dist' + route.path + '.html'
  await mkdir(file.slice(0, file.lastIndexOf('/')), { recursive: true })
  const metadata = siteUrl
    ? '<link rel="canonical" href="' + siteUrl.origin + route.path + '">\n<meta property="og:url" content="' + siteUrl.origin + route.path + '">\n<meta property="og:image" content="' + siteUrl.origin + '/social-preview.png">'
    : ''
  await writeFile(file, route.html.replace('</head>', () => metadata + '\n</head>'))
}
if (siteUrl) {
  await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + routes.map(route => '  <url><loc>' + siteUrl.origin + route.path + '</loc></url>').join('\n') + '\n</urlset>\n')
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteUrl.origin + '/sitemap.xml\n')
}
