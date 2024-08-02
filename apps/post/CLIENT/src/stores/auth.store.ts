import { createStore } from '~/stores';

const endpoints = {
  signIn: { path: 'login', method: 'post' },
  getSession: { path: 'user', method: 'post' },
  refresh: { path: 'refresh', method: 'post' },
  signUp: { path: 'register', method: 'post' },
  signOut: { path: 'logout', method: 'post' },
};

export const useAuthStore = createStore({
  id: 'authStore',
  state: () => ({
    callbackUrl: '/',
    status: '',
    token: '',
    refreshToken: '',
    data: null,
    auth: null,
  }),
  actions: {
    async update() { },
    async singIn(credentials, options) {
      const callbackUrl = options.callbackUrl || this.callbackUrl;
      const response: any = await $fetch('/auth/login', {
        method: 'POST',
        body: credentials
      });
      const { token, refreshToken } = response;
      this.token = token;
      this.refreshToken = refreshToken;
      // console.log('response:', response);

    },
    async singOut() { },
    async refresh() { },
    async signUp() { },
    async getSession() { }
  },
  getters: {
    menu: state => state.app['menu']
  },
});
