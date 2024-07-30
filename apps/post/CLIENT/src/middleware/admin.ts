import { useNuxtApp, useRuntimeConfig } from '#imports'
import { callWithNuxt } from '#app/nuxt'
// import { storeToRefs } from 'pinia'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { data, status } = useAuth();
  if ('authenticated' === status.value) {
    return;
  }
  const appStore = useAppStore();
  appStore.update({
    callbackUrl: to.path
  });
  // console.log('appStore: ', appStore);
  const runtimeConfig = await callWithNuxt(useNuxtApp(), useRuntimeConfig);
  return runtimeConfig.public?.auth?.provider?.pages?.login || '/account/login';
})
