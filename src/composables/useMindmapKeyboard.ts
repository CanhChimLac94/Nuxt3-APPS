import { onMounted, onUnmounted } from 'vue'
import { useMindmapStore } from '@/store/mindmapStore'

export function useMindmapKeyboard() {
  const store = useMindmapStore()

  const handler = (e: KeyboardEvent) => {
    // Skip if typing inside an input/textarea
    const tag = (e.target as HTMLElement)?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return

    if (e.ctrlKey || e.metaKey) {
      if (e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        store.undo()
      } else if (e.key === 'z' && e.shiftKey) {
        e.preventDefault()
        store.redo()
      } else if (e.key === 'y') {
        e.preventDefault()
        store.redo()
      }
      return
    }

    if (!store.selectedNodeId) return

    switch (e.key) {
      case 'Tab':
        e.preventDefault()
        store.addChildNode(store.selectedNodeId)
        break
      case 'Enter':
        e.preventDefault()
        store.addSiblingNode(store.selectedNodeId)
        break
      case 'Delete':
      case 'Backspace':
        if (store.selectedNodeId !== 'root') {
          e.preventDefault()
          store.deleteSelected()
        }
        break
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handler)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handler)
  })
}
