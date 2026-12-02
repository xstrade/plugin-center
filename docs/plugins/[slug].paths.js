import { readCatalog } from '../../scripts/catalog.mjs'
export default {
  paths: () => readCatalog().filter(p => !p.manual).map(p => ({ params: { slug: p.slug, name: p.name } }))
}
