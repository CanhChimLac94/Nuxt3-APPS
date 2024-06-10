<template>
  <ul class="check-list lh-28 mb-5" style="margin-bottom: 0;">
    <li v-for="(item, i) in list" :key="i">
      <i class="fas fa-check-circle change-color"></i> <span v-html="item"></span>
    </li>
  </ul>
</template>

<script setup lang="ts">
const prop = defineProps({
  list: { type: Object, default() { return []; } }
})
</script>
