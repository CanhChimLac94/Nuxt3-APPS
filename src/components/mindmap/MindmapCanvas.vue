<script setup lang="ts">
import { computed } from 'vue'
import { VueFlow } from '@vue-flow/core'
import { Background } from '@vue-flow/background'
import { Controls } from '@vue-flow/controls'
import { MiniMap } from '@vue-flow/minimap'
import '@vue-flow/core/dist/style.css'
import '@vue-flow/core/dist/theme-default.css'

import { useMindmapStore } from '@/store/mindmapStore'
import MindmapNodeComponent from './MindmapNode.vue'
import MindmapEdgeComponent from './MindmapEdge.vue'
import { getHiddenNodeIds } from '@/utils/mindmapHelpers'

const props = defineProps<{
  containerRef?: any
}>()

const store = useMindmapStore()

const hiddenIds = computed(() => getHiddenNodeIds(store.nodes))

const visibleNodes = computed(() => 
  store.nodes
    .filter(n => !hiddenIds.value.has(n.id))
    .map(n => ({
      ...n,
      selected: n.id === store.selectedNodeId
    }))
)

const visibleEdges = computed(() => 
  store.edges.filter(e => !hiddenIds.value.has(e.source) && !hiddenIds.value.has(e.target))
)

const handlePaneClick = () => {
  store.selectNode(null)
}

const handleNodeClick = (e: any) => {
  store.selectNode(e.node.id)
}

const onNodeDragStop = (e: any) => {
  e.nodes.forEach((n: any) => {
    store.moveNode(n.id, n.position)
  })
}

const isDark = computed(() => store.theme === 'dark')

</script>

<template>
  <div
    :ref="containerRef"
    :style="{
      width: '100%',
      height: '100%',
      background: isDark ? '#0f172a' : '#f8fafc',
    }"
  >
    <VueFlow
      :nodes="visibleNodes"
      :edges="visibleEdges"
      @pane-click="handlePaneClick"
      @node-click="handleNodeClick"
      @node-drag-stop="onNodeDragStop"
      :fit-view-on-init="true"
      :min-zoom="0.1"
      :max-zoom="4"
      :delete-key-code="null"
      :pan-on-scroll="true"
      :selection-on-drag="false"
      class="mindmap-flow"
    >
      <template #node-mindmapNode="nodeProps">
        <MindmapNodeComponent v-bind="nodeProps" />
      </template>
      
      <template #edge-mindmapEdge="edgeProps">
        <MindmapEdgeComponent v-bind="edgeProps" />
      </template>

      <Background
        :variant="'dots'"
        :gap="24"
        :size="1"
        :pattern-color="isDark ? '#1e293b' : '#e2e8f0'"
      />
      <Controls
        :style="{
          background: isDark ? '#1e293b' : '#ffffff',
          border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
          borderRadius: '8px',
        }"
      />
      <MiniMap
        :style="{
          background: isDark ? '#1e293b' : '#f1f5f9',
          border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
          borderRadius: '8px',
        }"
        :node-stroke-color="'#6366f1'"
        :node-color="(n: any) => n.data?.style?.backgroundColor || '#6366f1'"
      />
    </VueFlow>
  </div>
</template>

<style>
.mindmap-flow .vue-flow__controls-button {
  background-color: var(--controls-bg, #ffffff) !important;
  border-bottom: 1px solid var(--controls-border, #e2e8f0) !important;
}
.mindmap-flow .vue-flow__controls-button:last-child {
  border-bottom: none !important;
}
.mindmap-flow .vue-flow__controls-button svg {
  fill: var(--controls-fill, #1e293b) !important;
  opacity: 1 !important;
}
.mindmap-flow .vue-flow__controls-button:hover {
  background-color: var(--controls-hover, #f1f5f9) !important;
}

[data-theme='dark'] {
  --controls-bg: #1e293b;
  --controls-border: #334155;
  --controls-fill: #f1f5f9;
  --controls-hover: #334155;
}
</style>
