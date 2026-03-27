<template>
  <div class="rounded-xl bg-white/60 dark:bg-gray-800/60 p-3">
	<div class="flex justify-between text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
  	<span>{{ score.firstLetter }} {{ firstPercent }}%</span>
  	<span class="text-gray-400 dark:text-gray-500">{{ score.dimension }}</span>
  	<span>{{ score.secondScore }}% {{ score.secondLetter }}</span>
	</div>
	<div class="flex rounded-full overflow-hidden h-2.5">
  	<div
    	class="transition-all duration-700"
    	:style="{ width: score.firstScore + '%', background: leftColor }"
  	/>
  	<div
    	class="transition-all duration-700"
    	:style="{ width: score.secondScore + '%', background: rightColor }"
  	/>
	</div>
	<div class="mt-1.5 text-center text-[10px] text-gray-500 dark:text-gray-400">
  	{{ $t('dimension.preference', { strength: strengthLabel, winner: score.winner }) }}
	</div>
  </div>
</template>

<script setup lang="ts">
import type { DimensionScore } from '~/types'
import { getStrengthLabel } from '~/utils/scoring'

const props = defineProps<{ score: DimensionScore }>()

const COLORS: Record<string, [string, string]> = {
  EI: ['#f59e0b', '#6366f1'],
  SN: ['#10b981', '#8b5cf6'],
  TF: ['#3b82f6', '#ec4899'],
  JP: ['#0ea5e9', '#f97316'],
}

const leftColor = computed(() => COLORS[props.score.dimension]?.[0] ?? '#6366f1')
const rightColor = computed(() => COLORS[props.score.dimension]?.[1] ?? '#ec4899')
const firstPercent = computed(() => props.score.firstScore)
const strengthLabel = computed(() => getStrengthLabel(props.score.strength))
</script>
