<script setup lang="ts">
import { RouterView } from 'vue-router'

import GlobalHeader from '@/components/GlobalHeader.vue'
import GlobalFooter from '@/components/GlobalFooter.vue'

type MenuItem = {
  key: string
  label: string
  route: string
}

const siteTitle = '编程导航'

// 通过配置菜单项来驱动顶部导航栏
const menuItems: MenuItem[] = [
  { key: 'home', label: '首页', route: '/' },
  { key: 'about', label: '关于', route: '/about' },
]
</script>

<template>
  <a-layout class="basic-layout">
    <GlobalHeader :menu-items="menuItems" :site-title="siteTitle" />

    <a-layout-content class="basic-layout__content">
      <RouterView />
    </a-layout-content>

    <GlobalFooter />
  </a-layout>
</template>

<style scoped>
.basic-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.basic-layout__content {
  flex: 1;
  padding: 24px;
  margin: 16px;
  overflow: auto;
}

@media (max-width: 768px) {
  .basic-layout__content {
    padding: 12px;
    margin: 8px;
  }
}
</style>
