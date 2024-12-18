import { createStore } from '~/stores';

export const useStore = createStore({
  id: 'mainStore',
  state: () => ({
    callbackUrl: '/',
    app: {

    },
    menus: {
      'Home': '/',
      'Admin': '/admin',
      'Admin Test': '/admin/test',
      'Login': '/account/login',
    },
  }),
  actions: {

  },
  getters: {
    menu: state => state.app['menu']
  },
});
