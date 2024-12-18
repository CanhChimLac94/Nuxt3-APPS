import { createStore } from '~/stores';
import { post, log } from '~/service/http'

const endpoints = {
  signIn: { path: '/auth/login', method: 'post' },
  getSession: { path: '/auth/user', method: 'post' },
  refresh: { path: '/auth/refresh', method: 'post' },
  signUp: { path: '/auth/register', method: 'post' },
  signOut: { path: '/auth/logout', method: 'post' },
  login: { path: '/account/login', method: 'get' },
};

const TOKEN_KEY = 'token';
const REFRESH_TOKEN_KEY = 'refreshToken';

export const useAuthStore = createStore({
  id: 'authStore',
  state: () => ({
    callbackUrl: '/',
    authedStatus: 'authenticated',
    rawToken: null,
    rawRefeshToken: null,
    data: null,
  }),
  actions: {
    async update() { },
    async signIn(credentials, options) {
      try {
        const callbackUrl = options?.callbackUrl || this.callbackUrl;
        const response = await post(endpoints.signIn.path, credentials);
        const { token, refreshToken } = response;
        if (!token || !refreshToken) {
          const msg = response.msg || `Login fail: ${JSON.stringify({ token, refreshToken })}`;
          throw Error(msg)
        }
        this.token.set(token);
        this.refreshToken.set(refreshToken);
        await nextTick(this.getSession())
        if (this.auth && callbackUrl) {
          return navigateTo(callbackUrl);
        }
      } catch (error) {
        console.warn('Login fail: ', error);
        return error;
      }
    },
    async getSession() {
      if (!this.token.get() || this.auth) {
        return;
      }
      try {
        this.data = await post(endpoints.getSession.path);
      } catch (error) {
        console.log('get auth fail: ', error);
      }
      return this.auth;
    },
    async singOut() { },
    async refresh() {
      if (!this.token.expired()) {
        return;
      }
      if (!this.refreshToken.get()) {
        this.clearToken();
        return this.toLogin();
      };

      const response = await post(endpoints.refresh.path, {
        refreshToken: this.refreshToken.get()
      });

      try {
        const { token, refreshToken } = response;
        this.token.set(token);
        this.refreshToken.set(refreshToken);
        await nextTick(this.getSession());
      } catch (error) {

      }

      // console.log('refreshToken: ', response);
      return response;
    },
    async signUp() { },
    async getStatus() {
      if (import.meta.client && !this.data) {
        await this.getSession();
      }
      return {
        isAuthenticated: this.auth ? true : false,
      }
    },
    clearToken() {
      this.token.clear();
      this.refreshToken.clear();
    },
    toLogin() {
      return navigateTo(endpoints.login.path);
    }
  },
  getters: {
    token() {
      return {
        get: () => {
          if (!this.rawToken) {
            this.rawToken = localStorage.getItem(TOKEN_KEY);
          }
          return this.rawToken;
        },
        set: (_token) => {
          this.rawToken = _token;
          localStorage.setItem(TOKEN_KEY, _token);
        },
        clear: () => {
          this.token.set(null);
          localStorage.removeItem(TOKEN_KEY);
        },
        expired: () => {
          const tnow = Math.round(Date.now() / 1000);
          const exp = this.auth?.exp || 0;
          return tnow >= exp;
        }
      }
    },
    refreshToken() {
      return {
        get: () => this.rawRefeshToken || localStorage.getItem(REFRESH_TOKEN_KEY),
        set: (_refreshToken) => {
          this.rawRefeshToken = _refreshToken;
          localStorage.setItem(REFRESH_TOKEN_KEY, _refreshToken);
        },
        clear: () => {
          this.refreshToken.set(null);
          localStorage.removeItem(REFRESH_TOKEN_KEY);
        },
        expired: () => {
          return false;
        }
      }
    },
    status() {
      return this.auth ? this.authedStatus : null;
    },
    auth() {
      return this.data;
    },
  },
});
