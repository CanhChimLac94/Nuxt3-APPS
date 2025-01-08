<template>
  <themeCV1 :infor="infor" />
</template>

<script setup lang="ts">
import { profile } from '@/mixins/trandung.profile.js'
const infor = reactive(profile);
</script>
