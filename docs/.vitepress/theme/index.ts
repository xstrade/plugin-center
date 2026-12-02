import DefaultTheme from 'vitepress/theme'
import './custom.css'

import Catalog from './Catalog.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Catalog', Catalog)
  }
}
