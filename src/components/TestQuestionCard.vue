<template>
  <div class="question-card-wrap">
    <!-- Question number pill -->
    <div class="flex items-center justify-between mb-5">
      <span class="text-sm font-semibold text-gray-400 dark:text-gray-500">
        {{ $t('test.questionOf', { current: questionNumber, total: totalQuestions }) }}
      </span>
      <span
        v-if="isAnswered"
        class="inline-flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2.5 py-1 rounded-full"
      >
        <span class="material-icons text-sm">check</span>
        {{ $t('test.answered') }}
      </span>
    </div>

    <!-- Question text -->
    <div class="mb-8">
      <p class="text-xl font-semibold text-gray-900 dark:text-white leading-relaxed text-center">
        {{ questionText }}
      </p>
    </div>

    <!-- Likert Scale Buttons -->
    <div class="space-y-3">
      <!-- Labels row -->
      <div class="flex justify-between px-1 mb-1">
        <span class="text-[11px] text-gray-400 dark:text-gray-500">{{ $t('likert.full.sd') }}</span>
        <span class="text-[11px] text-gray-400 dark:text-gray-500">{{ $t('likert.full.n') }}</span>
        <span class="text-[11px] text-gray-400 dark:text-gray-500">{{ $t('likert.full.sa') }}</span>
      </div>

      <!-- Buttons row -->
      <div class="flex gap-3 justify-center" role="radiogroup" :aria-label="questionText">
        <button
          v-for="val in [1, 2, 3, 4, 5]"
          :key="val"
          type="button"
          class="answer-btn flex-1 py-4 rounded-2xl text-sm font-bold transition-all duration-200 border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 relative overflow-hidden"
          :class="getButtonClass(val)"
          :aria-label="getLabel(val)"
          :aria-checked="value === val"
          role="radio"
          @click="onAnswer(val)"
        >
          <span class="relative z-10 text-base">{{ val }}</span>
          <!-- selected ring pulse -->
          <span
            v-if="value === val"
            class="absolute inset-0 rounded-2xl animate-ping-once opacity-30"
            :class="getPingClass(val)"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Question } from '~/types'

const props = defineProps<{
  question: Question
  questionNumber: number
  totalQuestions: number
  value: number | undefined
}>()

const emit = defineEmits<{ update: [val: number] }>()

const { locale, t } = useI18n()

const isAnswered = computed(() => props.value !== undefined)

// Show Vietnamese content when locale is 'vi'
const questionText = computed(() =>
  locale.value === 'vi' && props.question.contentVi
    ? props.question.contentVi
    : props.question.content,
)

function getLabel(val: number) {
  return t(`likert.labels.${val}`) ?? String(val)
}

function onAnswer(val: number) {
  emit('update', val)
}

function getButtonClass(val: number) {
  if (props.value === val) {
    const colorMap: Record<number, string> = {
      1: 'bg-red-500 border-red-500 text-white scale-105 shadow-lg shadow-red-200 dark:shadow-red-900/30',
      2: 'bg-orange-400 border-orange-400 text-white scale-105 shadow-lg shadow-orange-200 dark:shadow-orange-900/30',
      3: 'bg-gray-400 border-gray-400 text-white scale-105 shadow-lg',
      4: 'bg-blue-500 border-blue-500 text-white scale-105 shadow-lg shadow-blue-200 dark:shadow-blue-900/30',
      5: 'bg-brand-600 border-brand-600 text-white scale-105 shadow-lg shadow-brand-200 dark:shadow-brand-900/30',
    }
    return colorMap[val] ?? 'bg-brand-600 border-brand-600 text-white scale-105'
  }
  return 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400 hover:text-brand-600 dark:hover:border-brand-400 dark:hover:text-brand-400 hover:scale-105'
}

function getPingClass(val: number) {
  const map: Record<number, string> = {
    1: 'bg-red-400',
    2: 'bg-orange-400',
    3: 'bg-gray-400',
    4: 'bg-blue-400',
    5: 'bg-brand-400',
  }
  return map[val] ?? 'bg-brand-400'
}
</script>
