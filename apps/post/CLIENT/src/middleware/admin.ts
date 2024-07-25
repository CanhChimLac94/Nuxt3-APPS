import { useNuxtApp, useRuntimeConfig } from '#imports'
import { callWithNuxt } from '#app/nuxt'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { data, status } = useAuth();
  if ('authenticated' === status.value) {
    // console.log('data user:', data.value);
    return;
  }
  const runtimeConfig = await callWithNuxt(useNuxtApp(), useRuntimeConfig);
  return runtimeConfig.public?.auth?.provider?.pages?.login || '/account/login';
})
