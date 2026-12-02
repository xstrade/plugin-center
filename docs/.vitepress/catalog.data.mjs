import { readCatalog } from '../../scripts/catalog.mjs'
export default {
  watch: ['../../catalog/products.json', '../../catalog/releases/*.json'],
  load: readCatalog
}
