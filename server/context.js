import { promises as fs } from 'fs'
import path from 'path'
import fg from 'fast-glob'

function clamp(str, max = 1200) {
  if (!str) return ''
  if (str.length <= max) return str
  return str.slice(0, max) + `\n... (${str.length - max} more chars)`
}

async function readIfExists(file) {
  try {
    return await fs.readFile(file, 'utf8')
  } catch {
    return ''
  }
}

export async function summarizeProject(rootDir = process.cwd()) {
  // Choose a small set of relevant files to avoid overloading context
  const important = [
    'README.md',
    'package.json',
    'vite.config.ts',
    'tsconfig.json',
    'tailwind.config.ts',
    'server/index.js',
    'server/providers/openai.js',
    'server/providers/gemini.js',
  ]

  const existing = await fg(important, { cwd: rootDir, dot: false, absolute: true })

  const pkgPath = path.join(rootDir, 'package.json')
  const pkgRaw = await readIfExists(pkgPath)
  let pkgSummary = ''
  if (pkgRaw) {
    try {
      const pkg = JSON.parse(pkgRaw)
      const deps = Object.keys(pkg.dependencies || {}).length
      const devDeps = Object.keys(pkg.devDependencies || {}).length
      pkgSummary = `package.json: name=${pkg.name}, version=${pkg.version}, scripts=${Object.keys(pkg.scripts || {}).join(', ')}, deps=${deps}, devDeps=${devDeps}`
    } catch {
      pkgSummary = 'package.json: (failed to parse)'
    }
  }

  const readme = await readIfExists(path.join(rootDir, 'README.md'))
  const readmeTitle = readme.split(/\r?\n/)[0]?.slice(0, 120)
  const readmeBlurb = clamp(readme.split(/\r?\n/).slice(1, 10).join('\n'), 600)

  const snippets = await Promise.all(
    existing.map(async (abs) => {
      const rel = path.relative(rootDir, abs)
      const content = await readIfExists(abs)
      return `--- ${rel} ---\n${clamp(content, 800)}`
    })
  )

  const summary = [
    '# Project Context',
    readmeTitle ? `Title: ${readmeTitle}` : '',
    readmeBlurb ? `Blurb: ${readmeBlurb}` : '',
    pkgSummary,
    'Key files (snippets):',
    ...snippets,
  ].filter(Boolean).join('\n')

  return summary
}
