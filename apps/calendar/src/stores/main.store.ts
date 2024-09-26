import { createStore } from '~/stores';
import { PAGES, THEMES } from '~/const';

const now = new Date();

export const mainStore = createStore({
  id: 'mainStore',
  state: () => ({
    currentPage: PAGES.MAIN,
    currentTheme: THEMES['01'],
    currentMonth: now.getMonth() + 1,
    currentYear: now.getFullYear(),
    selectedDay: now.getDate(),
  }),
  actions: {

  },
  getters: {
    // menu: state => state.app['menu']
  },
});
