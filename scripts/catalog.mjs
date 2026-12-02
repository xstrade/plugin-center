import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../catalog/', import.meta.url))
const json = file => JSON.parse(readFileSync(file, 'utf8'))
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function validate(record) {
  const { slug, name, description, version, published, notes, download } = record
  if (!slugPattern.test(slug) || typeof slug !== 'string' || slug === 'index') throw Error('Invalid slug')
  for (const field of [name, description, version, notes]) {
    if (typeof field !== 'string' || !field.trim()) throw Error('Missing public release text')
  }
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(published) || !Number.isFinite(Date.parse(published))) throw Error('Invalid publication time')
  if (download && new URL(download).protocol !== 'https:') throw Error('Expected an HTTPS download URL')
}

export function readCatalog() {
  const products = new Map(json(root + 'products.json').map(p => [p.slug, { ...p, manual: true, releases: [] }]))
  const dir = root + 'releases/'
  for (const file of existsSync(dir) ? readdirSync(dir).sort() : []) {
    const release = json(dir + file)
    validate(release)
    const product = products.get(release.slug) ?? { slug: release.slug, releases: [] }
    product.releases.push(release)
    products.set(product.slug, product)
  }
  for (const p of products.values()) {
    p.releases.sort((a, b) => b.published.localeCompare(a.published) || b.version.localeCompare(a.version, 'en', { numeric: true }))
    const latest = p.releases[0]
    if (latest && (!p.date || latest.published.slice(0, 10) >= p.date)) {
      Object.assign(p, { name: latest.name, description: latest.description, version: latest.version,
        date: latest.published.slice(0, 10), download: latest.download, status: undefined })
    }
  }
  return [...products.values()]
}
