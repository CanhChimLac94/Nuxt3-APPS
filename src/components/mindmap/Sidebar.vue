<script setup lang="ts">
import { computed } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'
import type { NodeShape, NodeStyle } from '@/types/mindmap'

const store = useMindmapStore()

const COLORS = [
  '#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6',
  '#8b5cf6', '#06b6d4', '#ef4444', '#84cc16', '#1e293b',
  '#ffffff',
]

const SHAPES: { key: NodeShape; label: string }[] = [
  { key: 'rounded', label: '▢ Rounded' },
  { key: 'rectangle', label: '▭ Rect' },
  { key: 'ellipse', label: '⬭ Ellipse' },
  { key: 'diamond', label: '◇ Diamond' },
]

const EMOJIS = ['🌟', '💡', '🚀', '⚡', '🎯', '🔥', '🌈', '💎', '🎨', '🧠', '📌', '✅']
const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24]
const FONT_WEIGHTS = ['normal', 'bold'] as const
const BORDER_STYLES = ['solid', 'dashed', 'dotted'] as const

const selectedNode = computed(() => store.nodes.find(n => n.id === store.selectedNodeId))
const style = computed(() => selectedNode.value?.data.style)

const isDark = computed(() => store.theme === 'dark')

const update = (changes: Partial<NodeStyle>) => {
  if (store.selectedNodeId) {
    store.updateNodeStyle(store.selectedNodeId, changes)
  }
}
</script>

<template>
  <div v-if="!selectedNode || !style" :class="[
    'fixed right-0 top-0 bottom-0 w-[240px] flex flex-col items-center justify-center p-6 text-[13px] text-center gap-2 border-l z-[90]',
    isDark ? 'bg-slate-900 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
  ]">
    <div class="text-[32px]">🖱️</div>
    <div>Select a node to<br />customize its style</div>
  </div>

  <div v-else :class="[
    'fixed right-0 top-0 bottom-0 w-[240px] overflow-y-auto p-4 flex flex-col border-l z-[90]',
    isDark ? 'bg-slate-900 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
  ]">
    <div class="font-bold text-[15px] mb-3 text-indigo-500">Node Style</div>

    <!-- Actions -->
    <div class="flex gap-1.5 flex-wrap mb-3">
      <button @click="store.addChildNode(store.selectedNodeId!)" class="action-btn" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'">+ Child</button>
      <button @click="store.addSiblingNode(store.selectedNodeId!)" class="action-btn" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'">+ Sibling</button>
      <button @click="store.duplicateNode(store.selectedNodeId!)" class="action-btn" :class="isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'">⧉ Dup</button>
    </div>

    <!-- Shape -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Shape</div>
    <div class="grid grid-cols-2 gap-1">
      <button
        v-for="s in SHAPES"
        :key="s.key"
        @click="update({ shape: s.key })"
        class="shape-btn"
        :class="[
          style.shape === s.key ? 'bg-indigo-500 text-white border-indigo-500' : (isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800')
        ]"
      >
        {{ s.label }}
      </button>
    </div>

    <!-- Background Color -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Background</div>
    <div class="flex flex-wrap gap-[5px]">
      <button
        v-for="c in COLORS"
        :key="c"
        @click="update({ backgroundColor: c })"
        class="color-btn"
        :style="{ background: c, border: style.backgroundColor === c ? '2px solid #6366f1' : `1px solid ${isDark ? '#334155' : '#e2e8f0'}` }"
      />
      <input
        type="color"
        :value="style.backgroundColor"
        @input="e => update({ backgroundColor: (e.target as HTMLInputElement).value })"
        class="color-input"
      />
    </div>

    <!-- Text Color -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Text Color</div>
    <div class="flex flex-wrap gap-[5px]">
      <button
        v-for="c in ['#ffffff', '#1e293b', '#f59e0b', '#10b981', '#ec4899', '#6366f1']"
        :key="c"
        @click="update({ textColor: c })"
        class="color-btn"
        :style="{ background: c, border: style.textColor === c ? '2px solid #6366f1' : `1px solid ${isDark ? '#334155' : '#e2e8f0'}` }"
      />
      <input
        type="color"
        :value="style.textColor"
        @input="e => update({ textColor: (e.target as HTMLInputElement).value })"
        class="color-input"
      />
    </div>

    <!-- Font Size -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Font Size</div>
    <div class="flex flex-wrap gap-1">
      <button
        v-for="s in FONT_SIZES"
        :key="s"
        @click="update({ fontSize: s })"
        class="font-size-btn"
        :class="[
          style.fontSize === s ? 'bg-indigo-500 text-white border-indigo-500' : (isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800')
        ]"
      >
        {{ s }}
      </button>
    </div>

    <!-- Font Weight -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Font Weight</div>
    <div class="flex gap-1.5">
      <button
        v-for="w in FONT_WEIGHTS"
        :key="w"
        @click="update({ fontWeight: w })"
        class="font-weight-btn"
        :class="[
          style.fontWeight === w ? 'bg-indigo-500 text-white border-indigo-500' : (isDark ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800')
        ]"
        :style="{ fontWeight: w }"
      >
        {{ w.charAt(0).toUpperCase() + w.slice(1) }}
      </button>
    </div>

    <!-- Border Style -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Border</div>
    <div class="flex gap-1.5">
      <button
        v-for="b in BORDER_STYLES"
        :key="b"
        @click="update({ borderStyle: b })"
        class="border-style-btn"
        :class="[
          style.borderStyle === b ? 'bg-indigo-500 text-white' : (isDark ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-800')
        ]"
        :style="{ border: `2px ${b} ${style.borderStyle === b ? '#6366f1' : (isDark ? '#334155' : '#e2e8f0')}` }"
      >
        {{ b }}
      </button>
    </div>

    <!-- Border Color -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Border Color</div>
    <div class="flex flex-wrap gap-[5px]">
      <button
        v-for="c in COLORS.slice(0,8)"
        :key="c"
        @click="update({ borderColor: c })"
        class="color-btn"
        :style="{ background: c, border: style.borderColor === c ? '2px solid #f59e0b' : `1px solid ${isDark ? '#334155' : '#e2e8f0'}` }"
      />
      <input
        type="color"
        :value="style.borderColor"
        @input="e => update({ borderColor: (e.target as HTMLInputElement).value })"
        class="color-input"
      />
    </div>

    <!-- Emoji -->
    <div class="section-label" :class="isDark ? 'text-slate-400' : 'text-slate-500'">Emoji</div>
    <div class="flex flex-wrap gap-1">
      <button
        @click="update({ emoji: undefined })"
        class="emoji-btn text-[11px]"
        :class="[
          !style.emoji ? 'bg-indigo-500 text-white' : (isDark ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-800')
        ]"
        :style="{ border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}` }"
      >
        None
      </button>
      <button
        v-for="emoji in EMOJIS"
        :key="emoji"
        @click="update({ emoji })"
        class="emoji-btn text-[16px]"
        :class="[
          style.emoji === emoji ? 'bg-indigo-500 text-white' : (isDark ? 'bg-slate-800' : 'bg-slate-100')
        ]"
        :style="{ border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}` }"
      >
        {{ emoji }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.action-btn {
  border-width: 1px;
  border-radius: 6px;
  padding: 5px 8px;
  font-size: 11px;
  cursor: pointer;
  flex: 1;
}
.section-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 12px 0 6px;
}
.shape-btn {
  border-width: 1px;
  border-radius: 6px;
  padding: 5px 6px;
  font-size: 11px;
  cursor: pointer;
}
.color-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  cursor: pointer;
}
.color-input {
  width: 26px;
  height: 26px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  padding: 0;
}
.font-size-btn {
  border-width: 1px;
  border-radius: 6px;
  padding: 3px 7px;
  font-size: 11px;
  cursor: pointer;
}
.font-weight-btn {
  flex: 1;
  border-radius: 6px;
  padding: 5px 0;
  font-size: 12px;
  cursor: pointer;
}
.border-style-btn {
  flex: 1;
  border-radius: 6px;
  padding: 4px 0;
  font-size: 10px;
  cursor: pointer;
}
.emoji-btn {
  border-radius: 6px;
  padding: 3px 8px;
  cursor: pointer;
}
</style>
