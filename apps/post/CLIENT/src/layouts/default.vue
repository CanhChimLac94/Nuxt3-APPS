<template>
  <v-app>
    <v-navigation-drawer permanent :rail="rail" @click="rail = false">
      <!--  -->
      <v-list-item
        prepend-avatar="https://media.canva.com/1/image-resize/1/550_550_92_JPG_F/czM6Ly9tZWRpYS1wcml2YXRlLmNhbnZhLmNvbS9rWGVzNC9NQUZfam5rWGVzNC8xL3AuanBn?osig=AAAAAAAAAAAAAAAAAAAAADuKL52l2Bmchy92bVbtU_NAGbMRk9hIWSj-25xWWeFi&exp=1710498639&x-canva-quality=thumbnail_large&csig=AAAAAAAAAAAAAAAAAAAAAKo8sc9c17_jRnFABB3Ptt_oy0l6Ts4nZfVSVuTbfQBr"
        title="John Leider" nav>
        <template v-slot:append>
          <v-btn icon="mdi-chevron-left" variant="text" @click.stop="rail = !rail"></v-btn>
        </template>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-music-box-multiple" title="Thư viện" value="lib"></v-list-item>
        <v-list-item prepend-icon="mdi-circle-double" title="Khám phá" value="discover"></v-list-item>
        <v-list-item prepend-icon="mdi-radio-tower" title="Radio" value="radio"></v-list-item>
        <v-divider></v-divider>
        <!-- <v-list-item prepend-icon="mdi-music-note-plus" title="New" value="new"></v-list-item> -->
        <v-list-item prepend-icon="mdi-creation-outline" title="New" value="new"></v-list-item>
        <v-list-item prepend-icon="mdi-shape-plus-outline" title="Chủ đề" value="topic"></v-list-item>
        <v-list-item prepend-icon="mdi-star-outline" title="Top 100" value="top"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar>
      <!-- <v-app-bar-nav-icon @click="rail = !rail"></v-app-bar-nav-icon> -->
      <v-btn>
        <NuxtLink to="/">Home</NuxtLink>
      </v-btn>
      <v-btn>
        <NuxtLink to="/admin">Admin</NuxtLink>
      </v-btn>
      <v-btn>
        <NuxtLink to="/admin/test">Admin Test</NuxtLink>
      </v-btn>
      <v-app-bar-title>Application</v-app-bar-title>
    </v-app-bar>
    <v-main>
      <div class="main-container pa-4">
        <slot></slot>
      </div>

      <b-player></b-player>
    </v-main>

  </v-app>
</template>

<script lang="js" setup>

import { ref } from "vue";
import { SHOP_WISE_HEAD } from "~/const/config";

const showLoader = ref(true);
const rail = ref(false)

useHead(SHOP_WISE_HEAD);

onMounted(() => {
  // window.test = 123;
  setTimeout(() => {
    showLoader.value = false;
  }, 700);

  // init();
});

</script>
