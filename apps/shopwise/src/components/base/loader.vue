<script setup>
defineProps({
  value: {
    type: Boolean,
    default: false,
  },
  show: {
    type: Boolean,
    default: false
  }

});
</script>

<template>
  <div class="preloader" v-if="show">
    <div class="lds-ellipsis">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
</template>
