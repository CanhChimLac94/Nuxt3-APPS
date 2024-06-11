<template>
  <ul class="check-list lh-28 mb-5" style="margin-bottom: 0;">
    <!-- <li v-for="(item, i) in list" :key="i">
      <i class="fas fa-check-circle change-color"></i><span v-html="item"></span>
    </li> -->
    <li v-for="(item, i) in list" :key="i">
      <span class="fa-li"><i class="fa-solid fa-check-circle change-color"></i></span><span v-html="item"></span>
    </li>
  </ul>
</template>

<script setup lang="ts">
const prop = defineProps({
  list: { type: Object, default() { return []; } }
})
</script>

<style lang="scss" scoped>
.check-list {
  padding-left: 0;
  list-style: none;

  li {
    padding: 5px 0 0 1.25rem;
    position: relative;

    .fa-li {
      left: -0.35rem;
    }
  }
}
</style>
