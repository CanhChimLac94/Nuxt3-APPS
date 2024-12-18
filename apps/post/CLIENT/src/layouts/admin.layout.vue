<template>
  <v-app>
    <v-navigation-drawer permanent :rail="rail" @click="rail = false">
      <v-list-item prepend-avatar="#avatar" :title="APP_NAME" nav>
        <template v-slot:append>
          <v-btn icon="mdi-chevron-left" variant="text" @click.stop="rail = !rail"></v-btn>
        </template>
      </v-list-item>
      <v-divider></v-divider>
      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-music-box-multiple" title="Menu" value="lib"></v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar>
      <v-app-bar-title>
        <nuxt-link to="/" v-text="APP_NAME" ></nuxt-link>
      </v-app-bar-title>
      <v-btn v-for="(path, menuName) in mainMenus" :key="menuName">
        <NuxtLink :to="path" v-text="menuName" />
      </v-btn>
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
import { APP_NAME } from '~/const'

const adminStore = useAdminStore();
const adminState = storeToRefs(adminStore);
const { mainMenus } = adminState;

const rail = ref(false)

useHead({
  title: `Admin-${APP_NAME}`
})

onMounted(() => {
  // init();
});

</script>
