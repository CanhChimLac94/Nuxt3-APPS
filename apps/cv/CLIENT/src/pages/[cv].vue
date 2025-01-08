<template>
  <themeCV1 :infor="infor" />
</template>

<script setup lang="ts">
import { profile } from '@/mixins/trandung.profile.js'
const route = useRoute();
const profileName = ref('cv')
if (route.params.cv) {
  profileName.value = route.params.cv;
}

const infor = reactive(profile);

// const 
</script>
