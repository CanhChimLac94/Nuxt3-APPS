import { useNuxtApp, useRuntimeConfig } from '#imports'
import { callWithNuxt } from '#app/nuxt'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { data, status } = useAuth();
  if ('authenticated' === status.value) {
    return;
  }
  const store = useStore();
  store.update({
    callbackUrl: to.path
  });
  // console.log('appStore: ', store);
  const runtimeConfig = await callWithNuxt(useNuxtApp(), useRuntimeConfig);
  return runtimeConfig.public?.auth?.provider?.pages?.login || '/account/login';
})
