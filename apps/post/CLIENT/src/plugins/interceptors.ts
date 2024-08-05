import { storeToRefs } from 'pinia';
import { useAuthStore } from '~/stores/auth.store'

const getToken = async () => {
  try {
    const authStore = await useAuthStore();
    const authState = storeToRefs(authStore);
    const { token } = authState;
    const _token = token?.value || null;

    if (!_token || !_token.get || typeof _token.get() !== 'string') {
      throw Error('token is not exist');
    }
    return _token.get();
  } catch (error) {
    console.log('get token error: ', error);
    return null;
  }
}

const refreshToken = async () => {
  const authStore = await useAuthStore();
  // const authState = storeToRefs(authStore);
  return await authStore.refresh();
}

async function onRequestError({ request, options, error }) {
  console.log("[fetch request error]", request, error);
}

async function onResponse({ request, options, response }) {
  console.log("[fetch response]", request, response.status, response);
}

async function onResponseError({ request, options, response }) {
  // console.log(
  //   "[fetch response error]",
  //   request,
  //   response.status,
  //   response.body
  // );
  if(403 === response.status){
    await refreshToken();
  }

}

const onRequest = async ({ request, options }) => {
  // await refreshToken();
  const token = await getToken() || '';
  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`
  };
}

export default defineNuxtPlugin(async (nuxtApp) => {
  globalThis.$fetch = globalThis.$fetch.create({
    onRequest,
    onRequestError,
    onResponse,
    onResponseError,
  });
})
