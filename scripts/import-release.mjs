import { createHash } from 'node:crypto'
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { validate } from './catalog.mjs'

const [, , manifestPath, eventPath] = process.argv
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
const { release } = JSON.parse(readFileSync(eventPath, 'utf8'))
if (release.draft || release.prerelease) throw Error('Expected a published stable release')
const { slug, name, description, download } = manifest
const record = { slug, name, description, download, version: release.tag_name, published: release.published_at }
if (manifest.notesSource === 'release-body') {
  record.notes = release.body
} else if (manifest.publicNotes?.version === release.tag_name) {
  record.notes = manifest.publicNotes.text
} else {
  throw Error('Provide publicNotes for this exact tag or explicitly select release-body')
}
validate(record)
const key = createHash('sha256').update(record.version).digest('hex')
const root = new URL('../catalog/releases/', import.meta.url)
mkdirSync(root, { recursive: true })
writeFileSync(new URL(record.slug + '-' + key + '.json', root), JSON.stringify(record, null, 2) + '\n')
