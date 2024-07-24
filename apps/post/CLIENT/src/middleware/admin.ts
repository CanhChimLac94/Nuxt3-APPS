import { useNuxtApp } from '#imports'
import { callWithNuxt } from '#app/nuxt'

export default defineNuxtRouteMiddleware(async (to, from) => {
  // console.log('From auth middleware')
  const nuxtApp = useNuxtApp()
  const auth = useAuth()
  const { status, signIn } = auth;
  console.log('auth: ', auth);
  
  if ('authenticated' === status.value) {
    return
  }
  try {
    const result = await callWithNuxt(nuxtApp, signIn, [null, { callbackUrl: to.path }])
    console.log('middleware admin: ', result);
  } catch (error) {
    console.log('error: ', error);
  }
  return '/account/login';
})
