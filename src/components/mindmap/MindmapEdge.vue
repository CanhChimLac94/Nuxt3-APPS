<script setup lang="ts">
import { computed } from 'vue'
import { BaseEdge, getSmoothStepPath, type EdgeProps } from '@vue-flow/core'

const props = defineProps<EdgeProps>()

const path = computed(() => getSmoothStepPath({
  sourceX: props.sourceX,
  sourceY: props.sourceY,
  targetX: props.targetX,
  targetY: props.targetY,
  sourcePosition: props.sourcePosition,
  targetPosition: props.targetPosition,
  borderRadius: 16
}))
</script>

<template>
  <BaseEdge
    :id="id"
    :path="path[0]"
    :style="{ stroke: '#6366f1', strokeWidth: 2, strokeOpacity: 0.7, fill: 'none' }"
  />
</template>
