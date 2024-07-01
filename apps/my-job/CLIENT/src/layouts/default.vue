<template>
  <v-app>
    <div class="main_content">
      <slot>
        <slot name="content"></slot>
      </slot>
    </div>
  </v-app>
</template>

<script lang="js" setup>

import { ref } from "vue";
// import { SHOP_WISE_HEAD } from "~/const/config";

const showLoader = ref(true);

useHead({});

onMounted(() => {
  // // window.test = 123;
  // setTimeout(() => {
  //   showLoader.value = false;
  // }, 700);
});

</script>
