<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'

const store = useMindmapStore()
const query = ref('')
const open = ref(false)

const results = computed(() => {
  const t = query.value.trim().toLowerCase()
  if (!t) return []
  return store.nodes.filter(n => n.data.label.toLowerCase().includes(t))
})

const isDark = computed(() => store.theme === 'dark')
const bg = computed(() => isDark.value ? '#1e293b' : '#ffffff')
const text = computed(() => isDark.value ? '#f1f5f9' : '#1e293b')
const border = computed(() => isDark.value ? '#334155' : '#e2e8f0')
const subText = computed(() => isDark.value ? '#94a3b8' : '#64748b')

const selectAndClose = (id: string) => {
  store.selectNode(id)
  open.value = false
}
</script>

<template>
  <button
    v-if="!open"
    @click="open = true"
    :style="{
      position: 'fixed', bottom: '80px', left: '50px',
      background: bg, border: `1px solid ${border}`,
      borderRadius: '8px', padding: '8px 12px', color: text,
      cursor: 'pointer', fontSize: '13px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      zIndex: 50,
    }"
    title="Search nodes (Ctrl+F)"
  >
    🔍 Search
  </button>

  <div v-else :style="{
    position: 'fixed', bottom: '80px', left: '16px', width: '260px',
    background: bg, border: `1px solid ${border}`,
    borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    zIndex: 50, overflow: 'hidden',
  }">
    <div :style="{ padding: '8px 12px', display: 'flex', gap: '8px', alignItems: 'center', borderBottom: `1px solid ${border}` }">
      <span>🔍</span>
      <input
        v-model="query"
        autofocus
        placeholder="Search nodes..."
        :style="{
          flex: 1, background: 'transparent', border: 'none', outline: 'none',
          color: text, fontSize: '14px',
        }"
      />
      <button @click="open = false" :style="{ background: 'none', border: 'none', color: subText, cursor: 'pointer', fontSize: '16px' }">✕</button>
    </div>
    
    <div :style="{ maxHeight: '240px', overflowY: 'auto' }">
      <div v-if="results.length === 0 && query.trim()" :style="{ padding: '12px 16px', color: subText, fontSize: '13px' }">
        No matches found
      </div>
      <button
        v-for="n in results"
        :key="n.id"
        @click="selectAndClose(n.id)"
        class="result-btn"
        :style="{ color: text, borderBottom: `1px solid ${border}` }"
      >
        <span :style="{ marginRight: '8px' }">{{ n.data.style.emoji || '○' }}</span>
        {{ n.data.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.result-btn {
  display: block;
  width: 100%;
  padding: 8px 16px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 13px;
}
.result-btn:hover {
  background: rgba(128, 128, 128, 0.1);
}

[data-theme='dark'] .result-btn:hover {
  background: #0f172a;
}
</style>
