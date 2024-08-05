import { useNuxtApp, useRuntimeConfig } from '#imports'
import { callWithNuxt } from '#app/nuxt'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const authStore = useAuthStore();
  const { isAuthenticated } = await authStore.getStatus();
  if (true === isAuthenticated) {
    return;
  }
  const store = useStore();
  store.update({
    callbackUrl: to.path
  });
  const runtimeConfig = await callWithNuxt(useNuxtApp(), useRuntimeConfig);
  return runtimeConfig.public?.auth?.provider?.pages?.login || '/account/login';
})
