
import cmenu from '../const/index';

const { MENUS, MENU_STEP, DATA_THEME_MENUS } = cmenu;

export const state = () => ({
  app: {
    drawer: false,
    isShowPlaylist: false,
    menuStep: 0,
    currentMenu: MENUS.MAIN,
    currentTheme: DATA_THEME_MENUS[0].theme,
    addedEventKey: false,
  },

  audio: {
    player: null,
    currentAudio: {},
    anbums:[],
    currentAnbum: {},
    playlist: [],
    playlistTemp: [],
    isPlaying: false,
    volume: 50,
    currentIndex: 0,
    duration: 0,
    runedTime: 0,
  },

})

export const mutations = {
  updateStore(state, payload) {
    state.app = {
      ...state.app,
      ...payload
    }
  },
  updateAudioInfo(state, payload) {
    state.audio = {
      ...state.audio,
      ...payload
    }
  },
};

