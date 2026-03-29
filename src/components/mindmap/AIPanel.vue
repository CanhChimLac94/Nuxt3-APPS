<script setup lang="ts">
import { ref, computed } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'
import type { AIGenerateResponse } from '@/types/mindmap'

const store = useMindmapStore()
const topic = ref('')
const loading = ref(false)
const open = ref(false)
const error = ref('')

const isDark = computed(() => store.theme === 'dark')
const bg = computed(() => isDark.value ? '#1e293b' : '#ffffff')
const text = computed(() => isDark.value ? '#f1f5f9' : '#1e293b')
const border = computed(() => isDark.value ? '#334155' : '#e2e8f0')
const subText = computed(() => isDark.value ? '#94a3b8' : '#64748b')

const generateMindmap = async () => {
  if (!topic.value.trim()) return
  loading.value = true
  error.value = ''
  try {
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic: topic.value }),
    })
    if (!res.ok) throw new Error('AI generation failed')
    const data: AIGenerateResponse = await res.json()
    const nodes = data.nodes.map(n => ({ ...n, type: 'mindmapNode' as const }))
    const edges = data.edges.map(e => ({ ...e, type: 'mindmapEdge' as const }))
    store.loadMindmap(nodes, edges)
    store.applyAutoLayout()
    open.value = false
    topic.value = ''
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <button
    v-if="!open"
    @click="open = true"
    :style="{
      position: 'fixed', bottom: '16px', left: '50px',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
      border: 'none', borderRadius: '8px', padding: '10px 16px',
      color: '#fff', cursor: 'pointer', fontSize: '13px', fontWeight: 600,
      boxShadow: '0 4px 16px rgba(99,102,241,0.4)', zIndex: 50,
      display: 'flex', alignItems: 'center', gap: '6px',
    }"
    title="Generate mindmap with AI"
  >
    ✨ AI Generate
  </button>

  <div v-else :style="{
    position: 'fixed', bottom: '16px', left: '16px', width: '300px',
    background: bg, border: `1px solid ${border}`,
    borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    zIndex: 50, overflow: 'hidden',
  }">
    <div :style="{
      padding: '12px 16px', borderBottom: `1px solid ${border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    }">
      <div :style="{ color: '#fff', fontWeight: 700, fontSize: '14px' }">✨ AI Mindmap Generator</div>
      <button @click="open = false" :style="{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '16px' }">✕</button>
    </div>

    <div :style="{ padding: '16px' }">
      <div :style="{ fontSize: '12px', color: subText, marginBottom: '10px' }">
        Enter a topic and AI will generate a mindmap structure for you.
      </div>

      <input
        v-model="topic"
        @keydown.enter="generateMindmap"
        autofocus
        placeholder='e.g. "Startup ideas", "Machine Learning"'
        :style="{
          width: '100%', padding: '8px 12px', borderRadius: '8px',
          border: `1px solid ${border}`, background: isDark ? '#0f172a' : '#f8fafc',
          color: text, fontSize: '13px', outline: 'none', boxSizing: 'border-box',
        }"
      />

      <div v-if="error" :style="{ color: '#f87171', fontSize: '12px', marginTop: '6px' }">{{ error }}</div>

      <div :style="{ display: 'flex', gap: '8px', marginTop: '10px' }">
        <button
          @click="generateMindmap"
          :disabled="loading || !topic.trim()"
          :style="{
            flex: 1, padding: '8px 0',
            background: loading || !topic.trim() ? '#334155' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none', borderRadius: '8px', color: '#fff',
            cursor: loading || !topic.trim() ? 'not-allowed' : 'pointer',
            fontSize: '13px', fontWeight: 600,
          }"
        >
          {{ loading ? '⏳ Generating...' : '✨ Generate' }}
        </button>
      </div>

      <div :style="{ marginTop: '12px', fontSize: '11px', color: subText }">
        <div :style="{ fontWeight: 600, marginBottom: '4px' }">Try these topics:</div>
        <button
          v-for="t in ['Startup ideas', 'Machine Learning', 'Personal goals', 'Project planning']"
          :key="t"
          @click="topic = t"
          class="topic-btn"
          :style="{
            background: isDark ? '#0f172a' : '#f1f5f9',
            border: `1px solid ${border}`, color: subText,
          }"
        >
          {{ t }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.topic-btn {
  border-radius: 4px;
  font-size: 11px;
  padding: 2px 8px;
  cursor: pointer;
  margin-right: 4px;
  margin-bottom: 4px;
}
</style>
