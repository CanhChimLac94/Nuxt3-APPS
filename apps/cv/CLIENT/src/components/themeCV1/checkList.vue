<template>
  <ul class="check-list lh-28 mb-3" style="margin-bottom: 0;">
    <li v-for="(item, keyName) in list" :key="keyName">
      <span class="fa-li">
        <i class="fa-solid fa-check-circle change-color"></i>
      </span>
      <span v-html="item" v-if="false === link"></span>
      <a :href="item" v-html="keyName" v-else></a>
    </li>
  </ul>
</template>

<script setup lang="ts">
const prop = defineProps({
  list: { type: Object, default() { return []; } },
  link: { type: Boolean, default() { return false } }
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
