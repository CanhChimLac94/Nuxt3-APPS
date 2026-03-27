<template>
  <div class="min-h-screen py-8 px-4">
    <div class="container mx-auto max-w-xl">
      <!-- Loading -->
      <div v-if="store.isLoading" class="text-center py-20">
        <div class="spinner mx-auto mb-4" />
        <p class="text-gray-500 dark:text-gray-400">{{ $t('test.loading') }}</p>
      </div>

      <!-- Error -->
      <div v-else-if="loadError" class="card p-8 text-center rounded-2xl">
        <span class="material-icons text-5xl text-red-400 mb-4 block">error_outline</span>
        <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{{ $t('test.failedTitle') }}</h2>
        <p class="text-gray-500 dark:text-gray-400 mb-6">{{ loadError }}</p>
        <button class="btn-primary px-6 py-2 rounded-lg" @click="loadQuestions">
          {{ $t('test.tryAgain') }}
        </button>
      </div>

      <!-- Submit Success: redirecting... -->
      <div v-else-if="store.isSubmitting" class="text-center py-20">
        <div class="spinner mx-auto mb-4" />
        <p class="text-gray-500 dark:text-gray-400">{{ $t('test.submitting') }}</p>
      </div>

      <template v-else-if="store.activeQuestions.length > 0">
        <!-- Header -->
        <div class="mb-6">
          <div class="flex items-center justify-between mb-4">
            <NuxtLink
              to="/"
              class="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 transition-colors"
            >
              <span class="material-icons text-base">arrow_back</span>
              {{ $t('test.backHome') }}
            </NuxtLink>
            <span class="text-sm font-semibold text-gray-500 dark:text-gray-400">
              {{ currentQuestionIndex + 1 }} / {{ store.activeQuestions.length }}
            </span>
          </div>

          <!-- Progress Bar -->
          <TestProgressBar
            :progress="store.progress"
            :answered="store.answeredCount"
            :total="store.totalQuestions"
          />
        </div>

        <!-- Restore banner -->
        <div
          v-if="hasRestoredSession && currentQuestionIndex === 0"
          class="mb-4 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex items-center gap-3"
        >
          <span class="material-icons text-blue-500 text-base">restore</span>
          <p class="text-xs text-blue-700 dark:text-blue-300 flex-1">{{ $t('test.restored') }}</p>
          <button
            class="text-xs text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 underline shrink-0"
            @click="clearAndRestart"
          >
            {{ $t('test.startFresh') }}
          </button>
        </div>

        <!-- Question Card (animated) -->
        <transition name="slide-question" mode="out-in">
          <div :key="currentQuestionIndex" class="card p-6 rounded-2xl mb-6">
            <TestQuestionCard
              :question="currentQuestion"
              :question-number="currentQuestionIndex + 1"
              :total-questions="store.activeQuestions.length"
              :value="store.answers[currentQuestion.id]"
              @update="onAnswer"
            />
          </div>
        </transition>

        <!-- Submit error -->
        <div
          v-if="store.error"
          class="mb-4 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 flex items-center gap-3"
        >
          <span class="material-icons text-red-500">error</span>
          <p class="text-sm text-red-700 dark:text-red-300">{{ store.error }}</p>
        </div>

        <!-- Navigation Buttons -->
        <div class="flex items-center justify-between gap-3">
          <!-- Previous -->
          <button
            :disabled="currentQuestionIndex === 0"
            class="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium disabled:opacity-40 disabled:cursor-not-allowed"
            @click="prevQuestion"
          >
            <span class="material-icons">chevron_left</span>
            {{ $t('test.prev') }}
          </button>

          <!-- Dot indicators (max 10 shown) -->
          <div class="flex gap-1 overflow-hidden max-w-[160px]">
            <button
              v-for="(q, i) in store.activeQuestions"
              :key="q.id"
              class="shrink-0 transition-all duration-200 rounded-full"
              :class="[
                i === currentQuestionIndex
                  ? 'w-5 h-2.5 bg-brand-600'
                  : store.answers[q.id] !== undefined
                    ? 'w-2.5 h-2.5 bg-brand-400'
                    : 'w-2.5 h-2.5 bg-gray-300 dark:bg-gray-600',
              ]"
              :aria-label="`Question ${i + 1}`"
              @click="goToQuestion(i)"
            />
          </div>

          <!-- Next or Submit -->
          <button
            v-if="currentQuestionIndex < store.activeQuestions.length - 1"
            class="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium"
            @click="nextQuestion"
          >
            {{ $t('test.next') }}
            <span class="material-icons">chevron_right</span>
          </button>

          <button
            v-else
            :disabled="!store.isAllAnswered"
            class="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium disabled:opacity-60 disabled:cursor-not-allowed"
            @click="submit"
          >
            <span class="material-icons">check_circle</span>
            {{ $t('test.seeResult') }}
          </button>
        </div>

        <!-- Remaining hint -->
        <p
          v-if="currentQuestionIndex === store.activeQuestions.length - 1 && !store.isAllAnswered"
          class="mt-4 text-center text-sm text-amber-600 dark:text-amber-400"
        >
          {{ $t('test.remaining', { count: store.totalQuestions - store.answeredCount }) }}
        </p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Question } from '~/types'
import { useTestStore } from '~/stores/test'

useHead({ title: 'Take the MBTI Test | MBTI Test App' })

const store = useTestStore()
const router = useRouter()

const loadError = ref<string | null>(null)
const hasRestoredSession = ref(false)
const currentQuestionIndex = ref(0)
const isAutoAdvancing = ref(false)

const currentQuestion = computed(
  () => store.activeQuestions[currentQuestionIndex.value],
)

async function loadQuestions() {
  store.isLoading = true
  loadError.value = null
  try {
    const data = await $fetch<Question[]>('/api/questions')
    store.setQuestions(data)
  }
  catch {
    loadError.value = 'Could not load questions. Please check your connection.'
  }
  finally {
    store.isLoading = false
  }
}

function onAnswer(val: number) {
  if (!currentQuestion.value) return
  store.setAnswer(currentQuestion.value.id, val)

  // Auto-advance to next question after short delay
  if (currentQuestionIndex.value < store.activeQuestions.length - 1 && !isAutoAdvancing.value) {
    isAutoAdvancing.value = true
    setTimeout(() => {
      currentQuestionIndex.value++
      window.scrollTo({ top: 0, behavior: 'smooth' })
      isAutoAdvancing.value = false
    }, 350)
  }
}

function nextQuestion() {
  if (currentQuestionIndex.value < store.activeQuestions.length - 1) {
    currentQuestionIndex.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function prevQuestion() {
  if (currentQuestionIndex.value > 0) {
    currentQuestionIndex.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function goToQuestion(index: number) {
  currentQuestionIndex.value = index
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function submit() {
  if (!store.isAllAnswered) return
  const result = await store.submitTest()
  if (result) {
    router.push(`/result/${result.id}`)
  }
}

function clearAndRestart() {
  store.reset()
  currentQuestionIndex.value = 0
  hasRestoredSession.value = false
}

onMounted(async () => {
  await loadQuestions()

  const hadAnswers = Object.keys(store.answers).length > 0
  store.loadFromStorage()
  if (!hadAnswers && Object.keys(store.answers).length > 0) {
    hasRestoredSession.value = true
    // Jump to first unanswered question if restored
    const firstUnanswered = store.activeQuestions.findIndex(
      (q) => store.answers[q.id] === undefined,
    )
    if (firstUnanswered >= 0) {
      currentQuestionIndex.value = firstUnanswered
    }
  }
})
</script>

<style scoped>
.slide-question-enter-active,
.slide-question-leave-active {
  transition: all 0.25s ease;
}
.slide-question-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.slide-question-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
