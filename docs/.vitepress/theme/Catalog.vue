<script setup>
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { data as products } from '../catalog.data.mjs'

const props = defineProps({ view: String, slug: String })
const product = computed(() => products.find(p => p.slug === props.slug))
const link = p => withBase('/plugins/' + p.slug)
const badge = v => /^\d/.test(v) ? 'v' + v : v
</script>

<template>
  <div v-if="view === 'cards'" class="project-grid">
    <a v-for="p in products" :key="p.slug" class="project-card" :href="link(p)">
      <div class="project-card-head">
        <span v-if="p.logo" :class="['project-logo', 'project-logo-' + p.logo]" aria-hidden="true"></span>
        <span class="project-version">{{ badge(p.version) }}</span>
      </div>
      <h3>{{ p.name }}</h3>
      <p>{{ p.description }}</p>
      <div v-if="p.tags" class="project-tags"><span v-for="t in p.tags" :key="t">{{ t }}</span></div>
      <span class="project-link">查看项目 <span aria-hidden="true">→</span></span>
    </a>
  </div>
  <table v-else-if="view === 'list'">
    <thead><tr><th>项目</th><th>用途</th><th>当前版本</th></tr></thead>
    <tbody><tr v-for="p in products" :key="p.slug">
      <td><a :href="link(p)">{{ p.name }}</a></td><td>{{ p.description }}</td>
      <td>{{ p.version }}<template v-if="p.status"> / {{ p.status }}</template></td>
    </tr></tbody>
  </table>
  <template v-else-if="view === 'detail'">
    <p v-if="!product.manual">{{ product.description }}</p>
    <ul><li>当前公开版本：<strong>{{ product.version }}</strong></li>
      <li>发布日期：{{ product.date }}</li>
      <li v-if="product.download"><a :href="product.download">官方下载</a></li>
    </ul>
  </template>
  <section v-else-if="view === 'history'" v-for="r in product.releases" :key="r.version">
    <h3>{{ badge(r.version) }} — {{ r.published.slice(0, 10) }}</h3>
    <p style="white-space: pre-wrap">{{ r.notes }}</p>
  </section>
</template>
