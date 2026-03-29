<script setup lang="ts">
import { ref } from 'vue'
import MindmapCanvas from '~/components/mindmap/MindmapCanvas.vue'
import Toolbar from '~/components/mindmap/Toolbar.vue'
import Sidebar from '~/components/mindmap/Sidebar.vue'
import SearchPanel from '~/components/mindmap/SearchPanel.vue'
import AIPanel from '~/components/mindmap/AIPanel.vue'
import { useMindmapKeyboard } from '~/composables/useMindmapKeyboard'

useMindmapKeyboard()

const canvasContainerRef = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="w-full h-screen relative overflow-hidden">
    <MindmapCanvas :containerRef="canvasContainerRef" />
    <Toolbar :canvasEl="canvasContainerRef" />
    <Sidebar />
    <SearchPanel />
    <AIPanel />
  </div>
</template>
