<template>
  <div>
	<!-- Hero Section -->
	<section class="hero-section py-20 px-4 text-center">
  	<div class="container mx-auto max-w-4xl">
    	<div class="mb-6">
      	<span class="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300 mb-4">
        	{{ $t('home.badge') }}
      	</span>
    	</div>
    	<h1 class="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
      	{{ $t('home.titleA') }}
      	<span class="text-gradient">{{ $t('home.titleB') }}</span>
    	</h1>
    	<p class="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
      	{{ $t('home.subtitle') }}
    	</p>

    	<div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
      	<NuxtLink
        	to="/test"
        	class="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
      	>
        	<span class="material-icons">play_arrow</span>
        	{{ $t('home.startFreeTest') }}
      	</NuxtLink>
      	<a
        	href="#how-it-works"
        	class="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-lg font-semibold border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-brand-500 hover:text-brand-600 dark:hover:border-brand-400 dark:hover:text-brand-400 transition-all duration-200"
      	>
        	<span class="material-icons">info_outline</span>
        	{{ $t('home.howItWorksCta') }}
      	</a>
    	</div>

    	<!-- Stats -->
    	<div class="grid grid-cols-3 gap-6 max-w-md mx-auto">
      	<div class="text-center">
        	<div class="text-3xl font-bold text-brand-600 dark:text-brand-400">48</div>
        	<div class="text-sm text-gray-500 dark:text-gray-400">{{ $t('home.stats.questions') }}</div>
      	</div>
      	<div class="text-center">
        	<div class="text-3xl font-bold text-brand-600 dark:text-brand-400">16</div>
        	<div class="text-sm text-gray-500 dark:text-gray-400">{{ $t('home.stats.types') }}</div>
      	</div>
      	<div class="text-center">
        	<div class="text-3xl font-bold text-brand-600 dark:text-brand-400">~10</div>
        	<div class="text-sm text-gray-500 dark:text-gray-400">{{ $t('home.stats.minutes') }}</div>
      	</div>
    	</div>
  	</div>
	</section>

	<!-- MBTI Types Grid -->
	<section class="py-16 px-4 bg-white dark:bg-gray-900">
  	<div class="container mx-auto max-w-5xl">
    	<h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-3">
      	{{ $t('home.typesTitle') }}
    	</h2>
    	<p class="text-center text-gray-500 dark:text-gray-400 mb-10">
      	{{ $t('home.typesSubtitle') }}
    	</p>
    	<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      	<div
        	v-for="t in allTypes"
        	:key="t.type"
        	class="type-card p-4 rounded-xl text-center cursor-default hover:scale-105 transition-transform duration-200"
        	:style="{ borderColor: t.color + '40', backgroundColor: t.color + '10' }"
      	>
        	<div class="text-2xl mb-1">{{ t.emoji }}</div>
        	<div class="font-bold text-lg" :style="{ color: t.color }">{{ t.type }}</div>
        	<div class="text-xs text-gray-500 dark:text-gray-400">{{ $t(`typeNicknames.${t.type}`) }}</div>
      	</div>
    	</div>
  	</div>
	</section>

	<!-- How It Works -->
	<section id="how-it-works" class="py-16 px-4 bg-gray-50 dark:bg-gray-950">
  	<div class="container mx-auto max-w-4xl">
    	<h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
      	{{ $t('home.howItWorksTitle') }}
    	</h2>
    	<div class="grid md:grid-cols-3 gap-8">
      	<div v-for="step in steps" :key="step.num" class="text-center">
        	<div
          	class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-brand-100 dark:bg-brand-900/30"
        	>
          	<span class="material-icons text-3xl text-brand-600 dark:text-brand-400">{{ step.icon }}</span>
        	</div>
        	<div class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          	{{ step.num }}. {{ $t(step.title) }}
        	</div>
        	<p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
          	{{ $t(step.desc) }}
        	</p>
      	</div>
    	</div>
  	</div>
	</section>

	<!-- 4 Dimensions -->
	<section class="py-16 px-4 bg-white dark:bg-gray-900">
  	<div class="container mx-auto max-w-4xl">
    	<h2 class="text-3xl font-bold text-center text-gray-900 dark:text-white mb-3">
      	{{ $t('home.dimensionsTitle') }}
    	</h2>
    	<p class="text-center text-gray-500 dark:text-gray-400 mb-10">
      	{{ $t('home.dimensionsSubtitle') }}
    	</p>
    	<div class="grid md:grid-cols-2 gap-6">
      	<div v-for="dim in dimensions" :key="dim.label" class="card p-6 rounded-2xl">
        	<div class="flex items-center gap-3 mb-3">
          	<span class="material-icons text-2xl" :style="{ color: dim.color }">{{ dim.icon }}</span>
          	<h3 class="text-lg font-semibold text-gray-900 dark:text-white">
            	{{ dim.label }}
          	</h3>
        	</div>
        	<div class="flex justify-between text-sm">
          	<div class="flex-1 pr-3">
            	<div class="font-semibold text-gray-800 dark:text-gray-200 mb-1">{{ dim.left.letter }} – {{ dim.left.name }}</div>
            	<p class="text-gray-500 dark:text-gray-400 text-xs">{{ dim.left.desc }}</p>
          	</div>
          	<div class="w-px bg-gray-200 dark:bg-gray-700" />
          	<div class="flex-1 pl-3">
            	<div class="font-semibold text-gray-800 dark:text-gray-200 mb-1">{{ dim.right.letter }} – {{ dim.right.name }}</div>
            	<p class="text-gray-500 dark:text-gray-400 text-xs">{{ dim.right.desc }}</p>
          	</div>
        	</div>
      	</div>
    	</div>
  	</div>
	</section>

	<!-- CTA -->
	<section class="py-20 px-4 text-center bg-gradient-to-br from-brand-600 to-brand-800">
  	<div class="container mx-auto max-w-2xl">
    	<h2 class="text-4xl font-bold text-white mb-4">{{ $t('home.ctaTitle') }}</h2>
    	<p class="text-brand-200 text-lg mb-8">{{ $t('home.ctaDesc') }}</p>
    	<NuxtLink
      	to="/test"
      	class="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-lg font-semibold bg-white text-brand-700 hover:bg-brand-50 shadow-lg hover:shadow-xl transition-all duration-200"
    	>
      	<span class="material-icons">psychology</span>
      	{{ $t('home.ctaButton') }}
    	</NuxtLink>
  	</div>
	</section>

	<!-- Disclaimer -->
	<section class="py-8 px-4 bg-amber-50 dark:bg-amber-950/30 border-t border-amber-200 dark:border-amber-800">
  	<div class="container mx-auto max-w-3xl text-center">
    	<div class="flex items-start gap-3 text-left">
      	<span class="material-icons text-amber-500 mt-0.5 flex-shrink-0">info</span>
      	<p class="text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
        	<strong>{{ $t('home.disclaimerTitle') }}</strong> {{ $t('home.disclaimerBody') }}
      	</p>
    	</div>
  	</div>
	</section>
  </div>
</template>

<script setup lang="ts">
import { mbtiTypes } from '~/data/mbti-types'

useHead({
  title: 'MBTI Test – Discover Your Personality Type | Free Assessment',
  meta: [
	{
  	name: 'description',
  	content: 'Take the free MBTI personality test. 48 scientifically-designed questions across 4 dimensions to reveal your personality type with detailed analysis.',
	},
  ],
})

const allTypes = Object.values(mbtiTypes)

const steps = [
  {
	num: 1,
	icon: 'quiz',
	title: 'home.steps.s1Title',
	desc: 'home.steps.s1Desc',
  },
  {
	num: 2,
	icon: 'analytics',
	title: 'home.steps.s2Title',
	desc: 'home.steps.s2Desc',
  },
  {
	num: 3,
	icon: 'insights',
	title: 'home.steps.s3Title',
	desc: 'home.steps.s3Desc',
  },
]

const dimensions = [
  {
	label: 'Energy: How you recharge',
	icon: 'bolt',
	color: '#f59e0b',
	left:  { letter: 'E', name: 'Extraversion', desc: 'Energized by social interaction and the outer world.' },
	right: { letter: 'I', name: 'Introversion', desc: 'Energized by solitude and the inner world of thoughts.' },
  },
  {
	label: 'Information: How you perceive',
	icon: 'search',
	color: '#10b981',
	left:  { letter: 'S', name: 'Sensing', desc: 'Focused on concrete facts, details, and present reality.' },
	right: { letter: 'N', name: 'iNtuition', desc: 'Focused on patterns, possibilities, and future ideas.' },
  },
  {
	label: 'Decisions: How you decide',
	icon: 'balance',
	color: '#3b82f6',
	left:  { letter: 'T', name: 'Thinking', desc: 'Decisions based on logic, objectivity, and analysis.' },
	right: { letter: 'F', name: 'Feeling', desc: 'Decisions based on values, empathy, and people impact.' },
  },
  {
	label: 'Structure: How you live',
	icon: 'event',
	color: '#8b5cf6',
	left:  { letter: 'J', name: 'Judging', desc: 'Prefers structure, planning, and decisive closure.' },
	right: { letter: 'P', name: 'Perceiving', desc: 'Prefers flexibility, spontaneity, and open options.' },
  },
]
</script>
