<script lang="ts" setup>
import { ref, computed, onMounted, toRaw } from "vue";
import { storeToRefs } from "pinia";
import { mainStore } from '~/stores/main.store';
import icon from '@/public/icon.png'

const store = mainStore();
const state = storeToRefs(store);
const { currentTheme } = state;
const rail = ref(true)
// useHead(HEAD);

const mainBackground = computed(() => ({
  "background-image": `url(${currentTheme.value})`,
}))

onMounted(() => {
  // console.log("currentTheme.value: ", currentTheme.value)
});
</script>

<template>
  <v-app>
    <v-navigation-drawer permanent :rail="rail" @click="rail = false">
      <v-list-item :prepend-avatar="icon" title="Video Download" nav>
        <template v-slot:append>
          <v-btn icon="mdi-chevron-left" variant="text" @click.stop="rail = !rail"></v-btn>
        </template>
      </v-list-item>
      <v-divider></v-divider>
      <v-list density="compact" nav>
        <!-- <v-list-item prepend-icon="mdi-music-box-multiple" title="Thư viện" value="lib"></v-list-item>
        <v-list-item prepend-icon="mdi-circle-double" title="Khám phá" value="discover"></v-list-item>
        <v-list-item prepend-icon="mdi-radio-tower" title="Radio" value="radio"></v-list-item>
        <v-divider></v-divider>
        <v-list-item prepend-icon="mdi-creation-outline" title="New" value="new"></v-list-item>
        <v-list-item prepend-icon="mdi-shape-plus-outline" title="Chủ đề" value="topic"></v-list-item>
        <v-list-item prepend-icon="mdi-star-outline" title="Top 100" value="top"></v-list-item> -->
      </v-list>
    </v-navigation-drawer>

    <v-app-bar>
      <!-- <v-app-bar-title>Current page name</v-app-bar-title> -->
      <!-- <v-btn v-for="(path, menuName) in menus" :key="menuName">
        <NuxtLink :to="path" v-text="menuName" />
      </v-btn> -->
    </v-app-bar>
    <v-main>
      <div class="main-app py-4" :style="mainBackground">
        <slot></slot>
      </div>
      <b-player></b-player>
    </v-main>
  </v-app>
</template>
<style lang="scss">
// @import '~/assets/scss/main.scss';
</style>
