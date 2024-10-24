<script setup>
import { ref } from "vue";
import $ from "~/service";

import iconYoutube from "~/assets/images/youtube-144.svg";
import iconTiktok from "~/assets/images/tiktok-144.svg";

const setChannel = (obj) => {
  return { ...obj };
};

const CHANNEL = {
  YOUTUBE: setChannel({ key: "youtube", text: "Youtube", icon: iconYoutube }),
  TIKTOK: setChannel({ key: "tiktok", text: "Tiktok", icon: iconTiktok }),
};

const actualLinks = ref([]);
const loading = ref(false);
const channelVieo = ref([]);
const videoLink = ref("");
const channel = ref("");
const title = ref("");

const getLinkDownload = () => {
  if (!videoLink.value) {
    return;
  }
  loading.value = true;
  actualLinks.value = [];
  $.getLinkDownload(channel.value, videoLink.value)
    .then((res) => {
      const { title, links } = res?.data || {};
      actualLinks.value = links;
      title.value = title;
      loading.value = false;
    })
    .catch(() => {
      loading.value = false;
    });
};

const convertLinkYoutube = (urls) => {
  return urls.filter((url) => true === url.downloadable);
};

const getYtbTitle = (item) => {
  return `${item.quality} ${item.hasVideo === true ? ".mp4" : ".mp3"} (${
    item.qualityLabel || item.audioBitrate
  })`;
};

const getTiktockTitle = (item) => {
  return item.title || "video.mp4";
};

const downloadVideo = (item) => {
  $.downloadLink(videoLink.value, item.url, item.titleDetail);
};

onMounted(() => {
  channelVieo.value = [];
  for (const chane in CHANNEL) {
    channelVieo.value.push(CHANNEL[chane]);
  }
  channel.value = CHANNEL.YOUTUBE;
});
</script>

<template>
  <v-row class="pt-4">
    <v-col cols="12" lg="6" offset-lg="3" v-if="false">
      <v-autocomplete
        v-model="channel"
        :items="channelVieo"
        dense
        chips
        small-chips
        clearable
        :item-value="($event) => $event"
        label="Kênh video"
      >
        <template #selection="data">
          <v-chip
            v-bind="data.attrs"
            :input-value="data.selected"
            close
            @click="data.select"
          >
            <v-avatar left>
              <v-img :src="data.item.icon"></v-img>
            </v-avatar>
            {{ data.item.text }}
          </v-chip>
        </template>
        <template #item="data">
          <v-list-item-avatar>
            <img :src="data.item.icon" />
          </v-list-item-avatar>
          <v-list-item-content>
            <v-list-item-title v-html="data.item.text" />
          </v-list-item-content>
        </template>
      </v-autocomplete>
    </v-col>
    <v-col cols="12" lg="6" offset-lg="3" class="d-flex justify-space-evenly">
      <v-chip v-for="(item, i) in channelVieo" :key="i" class="mx-2">
        <v-avatar left>
          <v-img :src="item.icon"></v-img>
        </v-avatar>
        {{ item.text }}
      </v-chip>
    </v-col>
    <v-col cols="12" lg="6" offset-lg="3">
      <v-text-field
        v-model="videoLink"
        label="Link video"
        clearable
        @click:append="getLinkDownload"
      ></v-text-field>
      <!-- append-icon="mdi-arrow-down-box" -->
    </v-col>
    <v-col cols="12" lg="6" offset-lg="3" class="d-flex">
      <v-btn
        @click="getLinkDownload"
        color="primary"
        :loading="loading"
        class="ml-auto"
        >Get link</v-btn
      >
    </v-col>
    <v-col cols="12" lg="6" offset-lg="3">
      <v-list flat>
        <v-list-item-group color="primary">
          <span v-text="title" class="video-title my-auto"></span>
          <v-list-item v-for="(item, i) in actualLinks" :key="i">
            <v-list-item-content>
              <v-list-item-title class="d-flex">
                <!-- <span v-text="item.titleDetail" class="video-title my-auto"></span> -->
                <video
                  :src="item.url"
                  controls
                  style="max-width: 200px"
                ></video>
                <v-spacer></v-spacer>
                <v-btn color="success" @click="downloadVideo(item)">
                  <v-icon>mdi-arrow-down</v-icon>
                </v-btn>
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-col>
  </v-row>
</template>
