<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia';
import { mainStore } from '~/stores/main.store';

const store = mainStore();
const state = storeToRefs(store);
const { currentPage, currentTheme } = state;

onMounted(() => {
  // console.log('currentPage: ', currentPage.value);
});

</script>

<template>
  <div class="main-wrapper">
    <component :is="currentPage"></component>
  </div>
</template>
