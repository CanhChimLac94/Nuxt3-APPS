import { defineStore } from 'pinia';
import { cloneVariable } from '~/const';

export const createStore = (options: any = {}) => {
  if (!options.actions?.update) {
    options.actions = {
      ...options.actions,
      update(payload) {
        cloneVariable(payload, this)
      }
    }
  }
  return defineStore(options);
}
