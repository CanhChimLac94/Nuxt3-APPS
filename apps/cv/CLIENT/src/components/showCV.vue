<template>
  <component :is="theme" :infor="infor" />
</template>

<script setup lang="ts">
import { reactive, resolveComponent, ref } from 'vue';
import { useRoute } from 'vue-router';
import { profile as profileTvDung } from '@/mixins/trandung.profile.js'

const route = useRoute();

const props = defineProps({
  theme: { type: String, default: 'themeCV1' },
})

const theme = resolveComponent(props.theme);
const profileName = ref('cv')

if (route.params.cv) {
  profileName.value = route.params.cv;
}
const infor = reactive(profileTvDung);

</script>