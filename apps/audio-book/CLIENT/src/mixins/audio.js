import _ from 'lodash';
import { mapState } from 'vuex';
import service from '../service';

const data = () => ({
  refreshIntervalId: null,
});

const _formatTime = (second = 0) => {
  let h = Math.floor(second / 3600);
  let m = Math.floor((second % 3600) / 60);
  let s = Math.round(second % 60);
  h = h < 10 ? `0${h}` : h;
  m = m < 10 ? `0${m}` : m;
  s = s < 10 ? `0${s}` : s;
  return `${h}:${m}:${s}`;
}

export default {
  data,
  computed: {
    ...mapState({
      isPlaying: state => state.audio.isPlaying,
      durationTime: state => _formatTime(state.audio.durationTime),
      currentTime: state => _formatTime(state.audio.runedTime),
    }),
    currentRate: {
      get() {
        const { runedTime, durationTime } = this.$store.state.audio;
        return Math.round((runedTime / durationTime) * 100);
      },
      set(val) {
        this.setCurrentRate(val);
      }
    },
    player() {
      return this.getPlayer();
    },
    volume: {
      get() {
        return this.$store.state.audio.volume;
      },
      set(val) {
        this.setVolume(val);
      }
    },

  },
  methods: {
    _formatTime,
    initData(pll = []) {
      const playlist = pll || [];
      this.updateAudioInfo({
        playlist,
      });
      if (pll.length > 0) {
        this.loadAudio(0);
      }
      this.setVolume(100);
    },
    play(bool = true) {
      this.player.pause();
      if (bool) {
        this.initTimer();
        this.player.play();
      } else if (!_.isEmpty(this.refreshIntervalId)) {
        clearInterval(this.refreshIntervalId);
      }
      this.updateAudioInfo({
        isPlaying: bool,
      });
    },
    pause() {
      this.play(false);
    },
    stop() {
      this.pause();
      if (this.player) {
        this.player.currentTime = 0;
      }
    },
    next() {
      const crrIndex = this.get('currentIndex', -1);
      this.playAt(crrIndex + 1);
    },
    prev() {
      const crrIndex = this.get('currentIndex', 1);
      this.playAt(crrIndex - 1);
    },
    mute() {
      this.setVolume(0);
    },
    volumUp(step = 1) {
      const crVolume = _.get(this.player, 'volume', 0) * 100;
      this.setVolume(crVolume + step);
    },
    volumDown(step = 1) {
      const crVolume = _.get(this.player, 'volume', 0) * 100;
      this.setVolume(crVolume - step);
    },
    setVolume(val = 50) {
      val = val > 100 ? 100 : (val < 0 ? 0 : val);
      val = Math.round(val);
      // console.log("volume: ", val);
      this.player.volume = val / 100;
      this.updateAudioInfo({
        volume: val
      });
    },
    setCurentTime(valTime = 0) {
      valTime = valTime || 0;
      this.player.currentTime = valTime;
      this.updateAudioInfo({
        runedTime: valTime
      });
    },
    setCurrentRate(rate) {
      const newCurrentTime = (rate / 100) * this.$store.state.audio.durationTime;
      this.setCurentTime(newCurrentTime);
    },
    playAt(index) {
      this.loadAudio(index, true);
    },
    getPlayer() {
      try {
        let player = document.getElementById('audioPlayer');
        if (undefined !== player
          && null !== player
          && '' !== player) {
          return player;
        }
        player = document.createElement('AUDIO');
        player.setAttribute('id', 'audioPlayer');
        player.controler = true;
        document.body.append(player);
        return player;
      } catch (err) {
        return {};
      }
    },
    async getAudioPath(audio) {
      this.updateAudioInfo({
        currentAudio: audio
      });
      return _.get(await service.loadYoutubeSource(
        _.get(audio, 'youtubeSource', '')
      ), 'audioPath');
    },
    async loadAudio(index, isAutoplay = false) {
      const audioPath = await this.getAudioPath(
        _.get(
          this.get('playlist', []),
          `${index}`, {}
        )
      );
      const isPlaying = this.get('isPlaying', false);
      if (_.isEmpty(audioPath)) return;
      this.stop();
      const audioPlayer = this.player;
      audioPlayer.src = decodeURI(audioPath);
      audioPlayer.loop = false;
      audioPlayer.playsInline = true;
      audioPlayer.autoplay = true;
      audioPlayer.currentTime = 0;
      audioPlayer.volume = this.get('volume', 50) / 100;
      audioPlayer.onended = () => {
        this.updateAudioInfo({
          isPlaying: false,
        });
        this.stop();
      }
      audioPlayer.onloadeddata = () => {
        this.updateAudioInfo({
          runedTime: 0,
          currentIndex: index,
          durationTime: _.get(audioPlayer, 'duration', 0),
        });
        this.play(isPlaying || isAutoplay);
      }
      audioPlayer.load();
    },
    get(prt, dftValue = null) {
      return _.get(this.$store.state.audio, prt, dftValue);
    },
    updateAudioInfo(objInfo) {
      this.$store.commit('updateAudioInfo', objInfo);
    },
    initTimer() {
      this.refreshIntervalId = setInterval(() => {
        if (this.isPlaying === true) {
          this.updateAudioInfo({
            runedTime: _.get(this.player, 'currentTime', 0),
          });
        }
      }, 1000);
    },
    addEventListener() {
      if (this.$store.state.app.addedEventKey === true) {
        return;
      }
      const document = window.document;
      document.addEventListener('keydown', (evt) => {
        evt.stopPropagation();
        // evt.preventDefault();
        switch (evt.keyCode) {
          case 32: // Space
            this.play(!this.get('isPlaying', false));
            break;
          case 39: // ArrowRight
            this.next();
            break;
          case 37:  // ArrowLeft
            this.prev();
            break;
          case 38: // ArrowUp
            this.volumUp();
            break;
          case 40: // ArrowDown
            this.volumDown();
            break;
          default:

            break;
        }
      });
      document.querySelector('body').focus();
      this.$store.commit("updateStore", {
        addedEventKey: true
      });
    },
  },
  mounted() {
    this.addEventListener();
  },

}