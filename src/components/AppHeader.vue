<template>
  <header class="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
	<div class="container mx-auto max-w-5xl px-4">
  	<nav class="flex items-center justify-between h-16">
    	<!-- Logo -->
    	<NuxtLink to="/" class="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
      	<span class="material-icons text-brand-600 dark:text-brand-400">psychology</span>
      	<span>MBTI<span class="text-brand-600 dark:text-brand-400">Test</span></span>
    	</NuxtLink>

    	<!-- Nav Links -->
    	<div class="hidden sm:flex items-center gap-6">
      	<NuxtLink
        	to="/"
        	class="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        	active-class="text-brand-600 dark:text-brand-400"
        	exact
      	>
        	{{ $t('nav.home') }}
      	</NuxtLink>
      	<NuxtLink
        	to="/test"
        	class="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        	active-class="text-brand-600 dark:text-brand-400"
      	>
        	{{ $t('nav.takeTest') }}
      	</NuxtLink>
    	</div>

    	<div class="flex items-center gap-2">
      	<!-- Language -->
      	<select
        	class="h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-600 dark:text-gray-200 px-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        	:aria-label="$t('nav.language')"
        	:value="locale"
        	@change="setLocale(($event.target as HTMLSelectElement).value)"
      	>
        	<option value="en">EN</option>
        	<option value="vi">VI</option>
      	</select>

      	<!-- Theme Toggle -->
      	<button
        	class="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        	:aria-label="isDark ? $t('nav.themeLight') : $t('nav.themeDark')"
        	@click="toggleTheme"
      	>
        	<span class="material-icons text-xl">{{ isDark ? 'light_mode' : 'dark_mode' }}</span>
      	</button>
    	</div>
  	</nav>
	</div>
  </header>
</template>

<script setup lang="ts">
const { isDark, toggleTheme } = useTheme()
const { locale, setLocale } = useI18n()
</script>
