<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'
import { exportJson, importJson } from '@/modules/mindmap/export/exportJson'
import { exportPng, exportSvg } from '@/modules/mindmap/export/exportImage'
import { exportPdf } from '@/modules/mindmap/export/exportPdf'
import { importMarkdownFile } from '@/modules/mindmap/export/importMarkdown'
import type { LayoutType, ExportFormat } from '@/types/mindmap'

const props = defineProps<{
  canvasEl?: HTMLElement | null
}>()

const store = useMindmapStore()

const LAYOUTS: { key: LayoutType; label: string; icon: string }[] = [
  { key: 'radial', label: 'Radial', icon: '◎' },
  { key: 'tree', label: 'Tree', icon: '🌳' },
  { key: 'horizontal', label: 'Horizontal', icon: '⟶' },
]

const exporting = ref(false)
const showExport = ref(false)
const importFileRef = ref<HTMLInputElement | null>(null)

const handleExport = async (format: ExportFormat) => {
  exporting.value = true
  showExport.value = false
  try {
    const el = props.canvasEl
    if (format === 'json') exportJson(store.nodes, store.edges)
    else if (format === 'png' && el) await exportPng(el)
    else if (format === 'svg' && el) await exportSvg(el)
    else if (format === 'pdf' && el) await exportPdf(el)
  } finally {
    exporting.value = false
  }
}

const handleImport = async (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return
  
  try {
    if (file.name.endsWith('.json')) {
      const data = await importJson(file)
      store.loadMindmap(data.nodes, data.edges)
    } else if (file.name.endsWith('.md') || file.name.endsWith('.txt')) {
      const data = await importMarkdownFile(file)
      store.loadMindmap(data.nodes, data.edges)
      store.applyAutoLayout()
    }
  } catch (err) {
    alert(`Import failed: ${(err as Error).message}`)
  }
  target.value = ''
}

const isDark = computed(() => store.theme === 'dark')

const bg = computed(() => isDark.value ? '#1e293b' : '#ffffff')
const text = computed(() => isDark.value ? '#f1f5f9' : '#1e293b')
const border = computed(() => isDark.value ? '#334155' : '#e2e8f0')
</script>

<template>
  <div
    :style="{
      position: 'fixed',
      top: '12px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '12px',
      padding: '8px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
      backdropFilter: 'blur(12px)',
    }"
  >
    <div :style="{ fontWeight: 700, fontSize: '16px', color: '#6366f1', marginRight: '8px', letterSpacing: '-0.5px' }">
      🧠 MindFlow
    </div>

    <div :style="{ width: '1px', height: '24px', background: border }" />

    <button class="toolbar-btn" @click="store.addNode(null)" title="Add root-level node">
      <span style="font-size: 16px">+</span> Add Node
    </button>

    <button class="toolbar-btn icon-btn" :style="{ opacity: store.past.length === 0 ? 0.4 : 1 }" @click="store.undo" :disabled="store.past.length === 0" title="Undo (Ctrl+Z)">
      ↩
    </button>
    <button class="toolbar-btn icon-btn" :style="{ opacity: store.future.length === 0 ? 0.4 : 1 }" @click="store.redo" :disabled="store.future.length === 0" title="Redo (Ctrl+Shift+Z)">
      ↪
    </button>

    <div :style="{ width: '1px', height: '24px', background: border }" />

    <button
      v-for="l in LAYOUTS"
      :key="l.key"
      class="toolbar-btn"
      :style="{
        background: store.layout === l.key ? '#6366f1' : 'transparent',
        color: store.layout === l.key ? '#fff' : text,
        borderColor: store.layout === l.key ? '#6366f1' : border,
      }"
      @click="store.setLayout(l.key)"
      :title="`${l.label} layout`"
    >
      {{ l.icon }} {{ l.label }}
    </button>

    <div :style="{ width: '1px', height: '24px', background: border }" />

    <div style="position: relative">
      <button class="toolbar-btn" @click="showExport = !showExport" :disabled="exporting">
        {{ exporting ? '⏳' : '📤' }} Export
      </button>
      <div v-if="showExport" :style="{
        position: 'absolute',
        top: '100%',
        right: 0,
        marginTop: '4px',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
        minWidth: '100px',
      }">
        <button
          v-for="f in ['json', 'png', 'svg', 'pdf'] as ExportFormat[]"
          :key="f"
          @click="handleExport(f)"
          class="dropdown-btn"
          :style="{ color: text }"
        >
          {{ f.toUpperCase() }}
        </button>
      </div>
    </div>

    <button class="toolbar-btn" @click="importFileRef?.click()">
      📥 Import
    </button>
    <input
      ref="importFileRef"
      type="file"
      accept=".json,.md,.txt"
      style="display: none"
      @change="handleImport"
    />

    <button class="toolbar-btn text-red-400 border-red-400" @click="store.deleteSelected" title="Delete selected node (Delete)">
      🗑 Delete
    </button>

    <div :style="{ width: '1px', height: '24px', background: border }" />

    <button class="toolbar-btn icon-btn" @click="store.setTheme(isDark ? 'light' : 'dark')" title="Toggle theme">
      {{ isDark ? '☀️' : '🌙' }}
    </button>
  </div>
</template>

<style scoped>
.toolbar-btn {
  background: transparent;
  border: 1px solid var(--border-color, #e2e8f0);
  color: var(--text-color, #1e293b);
  border-radius: 8px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.15s;
  white-space: nowrap;
}
.icon-btn {
  padding: 6px 10px;
  min-width: 36px;
  justify-content: center;
}
.dropdown-btn {
  display: block;
  width: 100%;
  padding: 8px 16px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 13px;
}
.dropdown-btn:hover {
  background: rgba(128, 128, 128, 0.1);
}

[data-theme='dark'] .toolbar-btn {
  --border-color: #334155;
  --text-color: #f1f5f9;
}
[data-theme='dark'] .dropdown-btn {
  --text-color: #f1f5f9;
}
</style>
