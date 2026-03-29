<script setup lang="ts">
import { ref, computed } from 'vue'
import { Handle, Position, type NodeProps } from '@vue-flow/core'
import { useMindmapStore } from '@/store/mindmapStore'
import type { MindmapNode } from '@/types/mindmap'

const props = defineProps<NodeProps<MindmapNode['data']>>()

const store = useMindmapStore()
const editing = ref(false)
const draft = ref(props.data.label)
const isHovered = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

const style = computed(() => props.data.style)

const borderRadius = computed(() => {
  if (style.value.shape === 'ellipse') return '50%'
  if (style.value.shape === 'diamond') return '4px'
  if (style.value.shape === 'rectangle') return '4px'
  return '12px'
})

const transform = computed(() => style.value.shape === 'diamond' ? 'rotate(45deg)' : undefined)

const handleDoubleClick = () => {
  editing.value = true
  draft.value = props.data.label
  setTimeout(() => inputRef.value?.select(), 50)
}

const commitEdit = () => {
  editing.value = false
  if (draft.value.trim() && draft.value !== props.data.label) {
    store.updateNodeLabel(props.id, draft.value.trim())
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') commitEdit()
  if (e.key === 'Escape') editing.value = false
}

const selectNode = () => store.selectNode(props.id)
const addSiblingNode = () => store.addSiblingNode(props.id)
const duplicateNode = () => store.duplicateNode(props.id)
const deleteNode = () => store.deleteNode(props.id)
const addChildNode = () => store.addChildNode(props.id)
const toggleCollapse = () => store.toggleCollapse(props.id)

const nodeStyle = computed(() => ({
  backgroundColor: '#6366f1',
  // backgroundColor: style.value.backgroundColor,
  borderColor: props.selected ? '#f59e0b' : style.value.borderColor,
  borderWidth: `${props.selected ? 3 : style.value.borderWidth}px`,
  borderStyle: style.value.borderStyle,
  borderRadius: borderRadius.value,
  color: style.value.textColor,
  fontSize: `${style.value.fontSize}px`,
  fontWeight: style.value.fontWeight,
  transform: transform.value,
  minWidth: '80px',
  maxWidth: '200px',
  padding: style.value.shape === 'ellipse' ? '12px 20px' : '8px 16px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column' as any,
  gap: '2px',
  userSelect: 'none' as any,
  boxShadow: props.selected
    ? '0 0 0 3px rgba(245, 158, 11, 0.4), 0 4px 20px rgba(0,0,0,0.4)'
    : '0 4px 16px rgba(0,0,0,0.3)',
  transition: 'box-shadow 0.2s, border-color 0.2s',
  position: 'relative' as any,
}))

const innerStyle = computed(() => style.value.shape === 'diamond'
  ? { transform: 'rotate(-45deg)', textAlign: 'center' as any }
  : { textAlign: 'center' as any }
)
</script>

<template>
  <div :style="nodeStyle" @dblclick="handleDoubleClick" @click="selectNode" @mouseenter="isHovered = true"
    @mouseleave="isHovered = false" class="node-container">
    <Handle type="target" :position="Position.Left" style="opacity: 0" />
    <Handle type="source" :position="Position.Right" style="opacity: 0" />

    <div :style="innerStyle">
      <div v-if="style.emoji || style.icon" style="font-size: 18px; line-height: 1">
        {{ style.emoji || style.icon }}
      </div>

      <input v-if="editing" ref="inputRef" v-model="draft" @blur="commitEdit" @keydown="handleKeyDown" autofocus style="
          background: transparent;
          border: none;
          outline: none;
          color: inherit;
          font-size: inherit;
          font-weight: inherit;
          text-align: center;
          width: 100%;
          min-width: 60px;
        " />
      <span v-else style="word-break: break-word; line-height: 1.4">
        {{ data.label }}
      </span>
    </div>

    <!-- Actions Toolbar -->
    <div v-if="isHovered && !editing" :style="{
      position: 'absolute',
      top: '-32px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '2px',
      background: store.theme === 'dark' ? '#1e293b' : '#ffffff',
      border: `1px solid ${store.theme === 'dark' ? '#334155' : '#e2e8f0'}`,
      padding: '2px',
      borderRadius: '6px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      zIndex: 50,
    }">
      <button @click.stop="addSiblingNode" class="action-btn" title="Add Sibling"
        :style="{ color: store.theme === 'dark' ? '#f1f5f9' : '#1e293b' }">
        ↲
      </button>
      <button @click.stop="duplicateNode" class="action-btn" title="Duplicate"
        :style="{ color: store.theme === 'dark' ? '#f1f5f9' : '#1e293b' }">
        ⧉
      </button>
      <button v-if="id !== 'root'" @click.stop="deleteNode" class="action-btn" title="Delete"
        :style="{ color: store.theme === 'dark' ? '#f1f5f9' : '#1e293b' }">
        &#x1F5D9;
      </button>
    </div>

    <!-- Add Child Button -->
    <button v-if="isHovered && !editing" @click.stop="addChildNode" :style="{
      position: 'absolute',
      right: '-12px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      background: '#6366f1',
      border: 'none',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      zIndex: 20,
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      fontSize: '16px',
      lineHeight: 1,
    }" title="Add Child">
      +
    </button>

    <!-- Collapse Toggle -->
    <button v-if="data.collapsed !== undefined" @click.stop="toggleCollapse" :style="{
      position: 'absolute',
      bottom: '-10px',
      right: '-10px',
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      background: '#6366f1',
      border: 'none',
      color: '#fff',
      fontSize: '10px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
      opacity: 0.8,
    }" :title="data.collapsed ? 'Expand' : 'Collapse'">
      <span v-if="data.collapsed">&#128065;</span>
      <span v-else>&#128274;</span>
    </button>
  </div>
</template>

<style scoped>
.action-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 4px;
}

.action-btn:hover {
  background: rgba(100, 116, 139, 0.2);
}
</style>
