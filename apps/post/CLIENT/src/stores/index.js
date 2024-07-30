import { defineStore } from 'pinia';
import { cloneVariable } from '../const';

export const useAppStore = defineStore('app', () => {

  const app = ref({
    drawer: false,
    isShowPlaylist: false,
    menuStep: 0,
    currentMenu: [],
    currentTheme: [],
    addedEventKey: false,
  });
  const callbackUrl = ref('/');

  function update(payload) {
    for (const p in payload) {
      try {
        const state = eval(`${p}`);
        if (typeof state.value !== 'object') {
          state.value = value;
        } else {
          cloneVariable(value, state.value);
        }
        // updateState(eval(`${p}`), payload[p]);
      } catch (error) {
        console.log('update app store error: ', error);
      }
    }
  }

  return { app, callbackUrl, update };
});
