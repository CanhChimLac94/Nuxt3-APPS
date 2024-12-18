import { createStore } from '~/stores';

export const useAdminStore = createStore({
  id: 'adminStore',
  state: () => ({
    mainMenus: {
      "admin menu 1": '/admin',
      "admin menu 2": '/admin',
      "admin menu 3": '/admin',
    }
  }),
  actions: {
    
  },
  getters: {

  }
})
