<template>
  <div class="position-relative">
    <i aria-hidden="true" class="fa change-color" :class="icon"></i>
    <div class="icoweb has-radio">
      <span id="cv-profile-gender-value" v-html="text"></span>
    </div>
  </div>
</template>

<script setup>
const prop = defineProps({
  icon: 'fa-venus-mars',
  text: 'name',
})
</script>
