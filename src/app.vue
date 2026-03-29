<script setup lang="ts">
import { onMounted } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'

const store = useMindmapStore()

onMounted(() => {
  // Sync data-theme attribute with initial store.theme on startup
  document.body.setAttribute('data-theme', store.theme)
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
