import { mapState } from 'vuex';

import audioService from './audio';
import cmenu from '~/const';
import service from '~/service'

const { MENUS, MENU_STEP } = cmenu;

const data = () => ({
  menuMode: '',
  // MAIN_MENU: MENUS.MAIN,
  // isShowFullScreenList: false,
  // isShowFullScreenPlaylist: false,
});

export default {
  mixins: [audioService],
  data,
  computed: {
    ...mapState({
      currentMenu: state => state.app.currentMenu,
      currentAudio: state => state.audio.currentAudio,
      currentAnbum: state => state.audio.currentAnbum,
      anbums: state => state.audio.anbums,
      playlistTemp: (state) => state.audio.playlistTemp,
      playlist: (state) => state.audio.playlist,
    }),
    drawer: {
      get() {
        return this.$store.state.app.drawer;
      },
      set(val) {
        this.updateStore({
          drawer: val
        });
      }
    },
    isShowPlaylist: {
      get() { return this.$store.state.app.isShowPlaylist; },
      set(val) { this.updateStore({ isShowPlaylist: val }) }
    },
    isShowFullScreenPlaylist: {
      get() { return this.$store.state.app.isShowFullScreenPlaylist || false; },
      set(val) { this.updateStore({ isShowFullScreenPlaylist: val }) }
    },
    isShowFullScreenList: {
      get() { return this.$store.state.app.isShowFullScreenList || false; },
      set(val) { this.updateStore({ isShowFullScreenList: val }) }
    },
    playlistFullScreen: {
      get() { return this.$store.state.app.playlistFullScreen || []; },
      set(val) { this.updateStore({ playlistFullScreen: val }) }
    },
  },
  methods: {
    updateStore(payload) {
      this.$store.commit('updateStore', payload);
    },
    updateAudioInfo(payload) {
      this.$store.commit('updateAudioInfo', payload);
    },
    init() {
      // this.loadPlaylist();
    },
    showPlaylist() {
      this.isShowPlaylist = !this.isShowPlaylist;
    },
    backMenu() {
      let currentMenu = MENUS.MAIN;
      if (this.currentMenu.value === MENUS.PLAYLIST_ITEM.value) {
        currentMenu = MENUS.PLAYLIST;
      }
      this.toMenu({
        value: currentMenu
      });
    },
    toMenu(menu) {
      this.drawer = false;
      setTimeout(() => {
        this.updateStore({
          currentMenu: menu.value
        });
        this.drawer = true;
      }, 355);
      if(menu.value === MENUS.PLAYLIST){
        this.loadPlaylist();
      }
    },
    isMainMenu() {
      return this.currentMenu.value === MENUS.MAIN.value;
    },
    playAnbum(index = 0) {
      this.updateAudioInfo({
        playlist: this.$store.state.audio.playlistTemp,
        currentAnbum: this.anbums[index],
      });
      this.loadAudio(index, true);
    },
    loadAnbum(anb) {
      this.loadPlaylistItems(anb.id);
      if (this.isShowFullScreenPlaylist === true) {
        this.setFullScreenListItem(); // open
        this.setFullScreenPlaylist(); // close        
      } else {
        this.toMenu({ value: MENUS.PLAYLIST_ITEM });
      }
    },
    async loadPlaylist(callBack = null) {
      const anbums = await service.loadPlaylist();
      this.updateAudioInfo({
        anbums
      });
      this.loadPlaylistItems(anbums[0].id);
    },
    async loadPlaylistItems(playlistId, callBack = null) {
      const playlist = this.$store.state.audio.playlist;
      const resData = await service.loadPlaylistItems(playlistId);
      if (playlist.length <= 0) {
        this.initData(resData);
        const anbum = _.find(this.anbums, (a) => a.id === playlistId);
        this.updateAudioInfo({
          currentAnbum: anbum
        });
      }
      this.updateAudioInfo({
        playlistTemp: resData,
      });
      this.playlistFullScreen = resData;
    },
    setFullScreenListItem() {
      this.isShowPlaylist = false;
      this.isShowFullScreenList = !this.isShowFullScreenList;
      this.playlistFullScreen = this.playlist;
    },
    setFullScreenPlaylist() {
      this.drawer = false;
      this.isShowFullScreenPlaylist = !this.isShowFullScreenPlaylist;
    }

  },

}