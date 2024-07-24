<template>
  <v-app>
    <v-app-bar>
      <v-btn>
        <NuxtLink to="/">Home</NuxtLink>
      </v-btn>
      <v-btn>
        <NuxtLink to="/admin">Admin</NuxtLink>
      </v-btn>
      <v-btn>
        <NuxtLink to="/admin/test">Admin Test</NuxtLink>
      </v-btn>
      <v-app-bar-title>Amin</v-app-bar-title>
    </v-app-bar>
    <v-main>
      <div class="main-container pa-4">
        <slot></slot>
      </div>
      <b-player></b-player>
    </v-main>
  </v-app>
</template>

<script lang="ts" setup>

// import { ref } from "vue";
// import { SHOP_WISE_HEAD } from "~/const/config";
// useHead(SHOP_WISE_HEAD);
// const showLoader = ref(true);
// const rail = ref(false)

onMounted(() => {

});

</script>
