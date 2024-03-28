<template>
  <v-footer app height="72" color="blue-grey-darken-4">
    <div class="player-container">
      <!-- Foodter player -->
      <v-row class="player-items justify-space-between">
        <v-col md="4" sm="12">
          book info
        </v-col>
        <v-col md="4" sm="12">
          <div class="actions">
            <v-btn size="default" variant="plain" icon="mdi-shuffle"></v-btn>
            <v-btn size="default" variant="plain" icon="mdi-skip-previous"></v-btn>
            <v-btn size="large" class="btn-player" variant="plain" icon="mdi-play-circle-outline"></v-btn>
            <v-btn size="default" variant="plain" icon="mdi-skip-next"></v-btn>
            <v-btn size="default" variant="plain" icon="mdi-repeat"></v-btn>
          </div>
          <div class="progress-bar">
            <span class="time curent-time">00:00</span>
            <div class="progress-content">
              <v-progress-linear model-value="20"></v-progress-linear>
            </div>
            <span class="time total-time">00:00</span>
          </div>
        </v-col>
        <v-col md="4" sm="12">
          controls
        </v-col>
      </v-row>
    </div>
  </v-footer>
</template>

<style lang="scss" scoped>
.player-container {
  width: 100%;
  .actions{
    display: flex;
    justify-content: center;
    align-items: center;
    .v-btn{
      margin: 0 0.125rem;
      // &.btn-player .v-icon{
      //   // font-size: 2rem;
      // }
    }
    padding: 0.5rem;
  }
  .progress-bar {
    display: flex;
    justify-content: space-between;
    align-content: center;
    .time{
      font-size: 0.5rem;
    }
    .progress-content{
      flex-grow: 1;
      align-content: center;
      padding: 0 0.35rem;
    }
  }
}
</style>
