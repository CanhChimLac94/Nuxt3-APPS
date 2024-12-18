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
  return authStore.toLogin();
})
