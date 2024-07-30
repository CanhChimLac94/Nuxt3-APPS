<template>
  <v-app>
    <v-navigation-drawer permanent :rail="rail" @click="rail = false">
      <!--  -->
      <v-list-item
        prepend-avatar="#"
        title="John Leider" nav>
        <template v-slot:append>
          <v-btn icon="mdi-chevron-left" variant="text" @click.stop="rail = !rail"></v-btn>
        </template>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-music-box-multiple" title="Menu" value="lib"></v-list-item>
        <!-- <v-list-item prepend-icon="mdi-circle-double" title="Khám phá" value="discover"></v-list-item>
        <v-list-item prepend-icon="mdi-radio-tower" title="Radio" value="radio"></v-list-item>
        <v-divider></v-divider>
        <v-list-item prepend-icon="mdi-creation-outline" title="New" value="new"></v-list-item>
        <v-list-item prepend-icon="mdi-shape-plus-outline" title="Chủ đề" value="topic"></v-list-item>
        <v-list-item prepend-icon="mdi-star-outline" title="Top 100" value="top"></v-list-item> -->
      </v-list>
    </v-navigation-drawer>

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

const rail = ref(false)

onMounted(() => {
  // init();
});

</script>
