<template>
  <div class="min-h-screen py-8 px-4">
	<div class="container mx-auto max-w-3xl">

  	<!-- Loading -->
  	<div v-if="pending" class="text-center py-20">
    	<div class="spinner mx-auto mb-4" />
    	<p class="text-gray-500 dark:text-gray-400">{{ $t('result.loading') }}</p>
  	</div>

  	<!-- Error -->
  	<div v-else-if="error || !result" class="card p-10 text-center rounded-2xl">
    	<span class="material-icons text-5xl text-red-400 mb-4 block">sentiment_dissatisfied</span>
    	<h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">{{ $t('result.notFoundTitle') }}</h2>
    	<p class="text-gray-500 dark:text-gray-400 mb-6">
      	{{ $t('result.notFoundBody') }}
    	</p>
    	<NuxtLink to="/test" class="btn-primary px-6 py-2 rounded-lg inline-block">
      	{{ $t('result.takeAgain') }}
    	</NuxtLink>
  	</div>

  	<template v-else>
    	<!-- Type Badge Hero -->
    	<div
      	class="result-hero card p-8 rounded-3xl text-center mb-8"
      	:style="{ background: `linear-gradient(135deg, ${typeData?.color}20, ${typeData?.color}08)`, borderColor: typeData?.color + '30' }"
    	>
      	<div class="text-5xl mb-3">{{ typeData?.emoji }}</div>
      	<div
        	class="text-6xl font-black mb-2 tracking-wider"
        	:style="{ color: typeData?.color }"
      	>
        	{{ result.type }}
      	</div>
      	<div class="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-1">
        	{{ $t(`typeNicknames.${result.type}`) }}
      	</div>
      	<p class="text-gray-500 dark:text-gray-400 text-sm max-w-sm mx-auto">
        	Completed {{ formatDate(result.completedAt) }}
      	</p>

      	<!-- Dimension bars -->
      	<div class="mt-6 grid grid-cols-2 gap-3">
        	<ResultDimensionBar
          	v-for="score in result.scoresByDimension"
          	:key="score.dimension"
          	:score="score"
        	/>
      	</div>
    	</div>

    	<!-- Action Buttons -->
    	<div class="flex flex-wrap gap-3 mb-8">
      	<NuxtLink
        	to="/test"
        	class="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm"
        	@click="retake"
      	>
        	<span class="material-icons text-base">refresh</span>
        	{{ $t('result.retake') }}
      	</NuxtLink>
      	<button
        	class="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm"
        	@click="share"
      	>
        	<span class="material-icons text-base">share</span>
        	{{ $t('result.share') }}
      	</button>
      	<button
        	class="btn-secondary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm"
        	@click="copyLink"
      	>
        	<span class="material-icons text-base">{{ copied ? 'check' : 'link' }}</span>
        	{{ copied ? $t('result.copied') : $t('result.copyLink') }}
      	</button>
    	</div>

    	<!-- Section A: Overview (always open) -->
    	<div class="card p-6 rounded-2xl mb-4">
      	<div class="flex items-center gap-3 mb-4">
        	<div class="w-10 h-10 rounded-xl flex items-center justify-center" :style="{ background: typeData?.color + '20' }">
          	<span class="material-icons" :style="{ color: typeData?.color }">auto_awesome</span>
        	</div>
        	<div>
        	<h2 class="text-lg font-bold text-gray-900 dark:text-white">{{ $t('result.overview') }}</h2>
        	<p class="text-xs text-gray-500 dark:text-gray-400">{{ $t('result.snapshot') }}</p>
        	</div>
      	</div>
      	<p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{{ localizedResult?.summary }}</p>

      	<!-- Strengths & Weaknesses -->
      	<div class="grid sm:grid-cols-2 gap-4 mt-4">
        	<div>
          	<h3 class="text-sm font-semibold text-green-700 dark:text-green-400 mb-2 flex items-center gap-1">
            	<span class="material-icons text-base">thumb_up</span>
            	{{ $t('result.strengths') }}
          	</h3>
          	<ul class="space-y-1">
            	<li
              	v-for="s in localizedResult?.strengths"
              	:key="s"
              	class="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
            	>
              	<span class="material-icons text-green-500 text-base mt-0.5">check_circle</span>
              	{{ s }}
            	</li>
          	</ul>
        	</div>
        	<div>
          	<h3 class="text-sm font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center gap-1">
            	<span class="material-icons text-base">thumb_down</span>
            	{{ $t('result.weaknesses') }}
          	</h3>
          	<ul class="space-y-1">
            	<li
              	v-for="w in localizedResult?.weaknesses"
              	:key="w"
              	class="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
            	>
              	<span class="material-icons text-red-400 text-base mt-0.5">cancel</span>
              	{{ w }}
            	</li>
          	</ul>
        	</div>
      	</div>
    	</div>

    	<!-- Section B: Detailed Analysis (collapsed by default) -->
    	<ResultAccordion :title="$t('result.detailed')" icon="psychology" class="mb-4">
      	<p class="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{{ localizedResult?.detail }}</p>

      	<!-- Careers -->
      	<div class="mb-4">
        	<h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
          	<span class="material-icons text-base text-brand-500">work</span>
          	{{ $t('result.careers') }}
        	</h3>
        	<div class="flex flex-wrap gap-2">
          	<span
            	v-for="c in localizedResult?.careers"
            	:key="c"
            	class="px-3 py-1 rounded-full text-sm bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300"
          	>
            	{{ c }}
          	</span>
        	</div>
      	</div>

      	<!-- Relationships -->
      	<div class="mb-4">
        	<h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
          	<span class="material-icons text-base text-pink-500">favorite</span>
          	{{ $t('result.relationships') }}
        	</h3>
        	<p class="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{{ localizedResult?.relationships }}</p>
      	</div>

      	<!-- Compatible Types -->
      	<div class="mb-4">
        	<h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
          	<span class="material-icons text-base text-purple-500">people</span>
          	{{ $t('result.compatible') }}
        	</h3>
        	<div class="flex flex-wrap gap-2">
          	<span
            	v-for="ct in localizedResult?.compatibleTypes"
            	:key="ct"
            	class="px-3 py-1 rounded-full text-sm font-semibold bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
          	>
            	{{ ct }}
          	</span>
        	</div>
      	</div>

      	<!-- Famous Examples -->
      	<div>
        	<h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
          	<span class="material-icons text-base text-amber-500">star</span>
          	{{ $t('result.famous', { type: result.type }) }}
        	</h3>
        	<div class="flex flex-wrap gap-2">
          	<span
            	v-for="f in localizedResult?.famousExamples"
            	:key="f"
            	class="px-3 py-1 rounded-full text-sm bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
          	>
            	{{ f }}
          	</span>
        	</div>
      	</div>
    	</ResultAccordion>

    	<!-- Section C: Advice (collapsed by default) -->
    	<ResultAccordion :title="$t('result.advice')" icon="tips_and_updates" class="mb-4">
      	<div class="grid sm:grid-cols-2 gap-6">
        	<div>
          	<h3 class="text-sm font-bold text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
            	<span class="material-icons text-base">check_circle</span>
            	{{ $t('result.do') }}
          	</h3>
          	<ul class="space-y-2">
            	<li
              	v-for="d in localizedResult?.dos"
              	:key="d"
              	class="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
            	>
              	<span class="material-icons text-green-400 text-base mt-0.5 shrink-0">arrow_right</span>
              	{{ d }}
            	</li>
          	</ul>
        	</div>
        	<div>
          	<h3 class="text-sm font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
            	<span class="material-icons text-base">cancel</span>
            	{{ $t('result.dont') }}
          	</h3>
          	<ul class="space-y-2">
            	<li
              	v-for="d in localizedResult?.donts"
              	:key="d"
              	class="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
            	>
              	<span class="material-icons text-red-400 text-base mt-0.5 shrink-0">remove_circle_outline</span>
              	{{ d }}
            	</li>
          	</ul>
        	</div>
      	</div>
    	</ResultAccordion>

    	<!-- Disclaimer -->
    	<div class="mt-8 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 flex items-start gap-3">
      	<span class="material-icons text-amber-500 mt-0.5 shrink-0 text-base">info</span>
      	<p class="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
        	{{ $t('result.disclaimer') }}
      	</p>
    	</div>
  	</template>
	</div>
  </div>
</template>

<script setup lang="ts">
import { mbtiTypes } from '~/data/mbti-types'
import { mbtiTypesVi } from '~/data/mbti-types-vi'
import type { MbtiResult } from '~/types'
import { useTestStore } from '~/stores/test'

const route = useRoute()
const store = useTestStore()
const { locale } = useI18n()
const id = route.params.id as string
const copied = ref(false)

const { data: result, pending, error } = await useFetch<MbtiResult>(`/api/result/${id}`)

const typeData = computed(() =>
  result.value ? mbtiTypes[result.value.type] : null,
)

// Locale-aware content: merge VI translations on top of EN base when locale='vi'
const localizedResult = computed(() => {
  if (!result.value) return null
  if (locale.value !== 'vi') return result.value
  const vi = mbtiTypesVi[result.value.type]
  if (!vi) return result.value
  return {
    ...result.value,
    summary: vi.summary ?? result.value.summary,
    detail: vi.detail ?? result.value.detail,
    strengths: vi.strengths ?? result.value.strengths,
    weaknesses: vi.weaknesses ?? result.value.weaknesses,
    dos: vi.dos ?? result.value.dos,
    donts: vi.donts ?? result.value.donts,
    careers: vi.careers ?? result.value.careers,
    relationships: vi.relationships ?? result.value.relationships,
  }
})

useHead(() => ({
  title: result.value
    ? `${result.value.type} – ${typeData.value?.nickname} | MBTI Test`
    : 'Your MBTI Result',
  meta: [
    {
      name: 'description',
      content: result.value
        ? `You are ${result.value.type} – ${typeData.value?.nickname}. ${result.value.summary}`
        : 'Your MBTI personality test result.',
    },
  ],
}))

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(locale.value === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function retake() {
  store.reset()
}

async function share() {
  const url = window.location.href
  const text = result.value
	? `I just took the MBTI personality test and I'm ${result.value.type} – ${typeData.value?.nickname}! Take the test yourself:`
	: 'Check out my MBTI test result!'

  if (navigator.share) {
	try {
  	await navigator.share({ title: 'My MBTI Result', text, url })
	}
	catch {}
  }
  else {
	copyToClipboard(url)
  }
}

async function copyLink() {
  await copyToClipboard(window.location.href)
}

async function copyToClipboard(text: string) {
  try {
	await navigator.clipboard.writeText(text)
	copied.value = true
	setTimeout(() => (copied.value = false), 2000)
  }
  catch {}
}
</script>
