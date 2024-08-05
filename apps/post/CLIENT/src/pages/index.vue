<template>
  <v-sheet class="mx-auto pa-2 pt-6" :class="t > 1 ? 'mt-4' : ''" v-for="t in 3" :key="t">
    <v-sheet color="px-2" height="24" rounded="pill" width="auto">
      <span>Topic-Name</span>
    </v-sheet>
    <v-slide-group show-arrows>
      <v-slide-group-item v-for="n in 15" :key="n">
        <v-sheet class="ma-3" color="grey-lighten-1" height="200" width="250" rounded>
          <!--  -->
        </v-sheet>
      </v-slide-group-item>
    </v-slide-group>
  </v-sheet>
</template>
<script setup>
// import { storeToRefs } from 'pinia';

// const store = useStore();
// const storeState = storeToRefs(store);
// const { callbackUrl, app, menu } = storeState;

// const auth = useAuthStore();

// const { data: response } = await post('/auth/user');
// $log('response:', response);

onMounted(() => {
  // console.log('auth store: ', auth);
  // auth.singIn({
  //   account: 'admin',
  //   password: 'canhchimlac@94'
  // }, { callbackUrl: '/' })
  // store.update({
  //   callbackUrl: '/admin',
  //   app: {
  //     menu: 'menu ahihi'
  //   }
  // });
  // console.log('menu: ', {
  //   app: app.value,
  //   menu: app.value.menu,
  //   callbackUrl: callbackUrl.value
  // });
  // init();
});
</script>
