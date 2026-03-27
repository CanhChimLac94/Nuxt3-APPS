<template>
  <footer class="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-8 mt-auto">
	<div class="container mx-auto max-w-5xl px-4 text-center">
  	<div class="flex items-center justify-center gap-2 mb-3">
    	<span class="material-icons text-brand-600 dark:text-brand-400">psychology</span>
    	<span class="font-bold text-gray-900 dark:text-white">MBTITest</span>
  	</div>
  	<p class="text-xs text-gray-400 dark:text-gray-500 max-w-lg mx-auto leading-relaxed">
    	{{ $t('footer.disclaimer') }}
  	</p>
  	<p class="text-xs text-gray-400 dark:text-gray-500 mt-2">
    	© {{ new Date().getFullYear() }} MBTITest. {{ $t('footer.rights') }}
  	</p>
	</div>
  </footer>
</template>
