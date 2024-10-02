<script setup>
import { AmLichFull } from "~/libs/lunarCalendar";
const date = new Date();
const dd = date.getDate();
const mm = date.getMonth() + 1;
const yy = date.getFullYear();

const lunarDate = ref(AmLichFull(dd, mm, yy));
</script>

<template>
  <v-sheet light min-height="90%" width="100%" class="bg-none detail-contain">
    <v-row>
      <v-col class="d-flex" app>
        <v-btn icon top left fab @click="backToMain()">
          <v-icon color="grey darken-1">mdi-arrow-left</v-icon>
        </v-btn>
        <v-spacer />
        <button text pain>
          <span
            v-text="`${dd}-${mm}-${yy}`"
            class="text-blue-grey text-darken-1"
          ></span>
        </button>
        <v-spacer />
        <v-btn fab icon top right></v-btn>
      </v-col>
    </v-row>
    <v-row class="fill-height">
      <v-col cols="12" class="fill-height text-center">
        <p v-html="selectedDay" class="text-grey text-darken-1 text-h1"></p>
        <p
          v-html="`${lunarDate.thuTrongTuan}`"
          class="text-indigo text-darken-4 text-h3"
        ></p>
      </v-col>
      <v-col cols="12">
        <v-sheet width="100%" class="al-detail text-grey-darken-4">
          <v-row class="detail-contents ma-0 py-1">
            <v-col cols="6" class="text-center detail-left pa-0">
              <p
                v-text="`${lunarDate.day}/${lunarDate.month}`"
                class="text-h2 text-orange text-darken-4"
              ></p>
              <p v-text="`(${lunarDate.tietKhi})`" class="text-h7"></p>
              <v-table class="bg-none bd-none">
                <template v-slot:default>
                  <tbody class="text-light-green text-darken-4">
                    <tr>
                      <td>Ngày</td>
                      <td colspan="1" class="text-h6">
                        <span
                          v-text="`${lunarDate.tenNgay}`"
                          class="text-blue-grey text-darken-1"
                        ></span>
                      </td>
                    </tr>
                    <tr>
                      <td v-text="'Tháng'"></td>
                      <!-- <td
                        v-text="`${lunarDate.month}`"
                        class="text-deep-purple text-darken-4 text-h6"
                      ></td> -->
                      <td v-text="`${lunarDate.tenThang}`"></td>
                    </tr>
                    <tr class="text-deep-orange text-darken-4">
                      <!-- <td v-text="`${lunarDate.year}`" class="text-h5"></td> -->
                      <td
                        v-text="`${lunarDate.tenNam}`"
                        colspan="2"
                        class="text-h5"
                      ></td>
                    </tr>
                  </tbody>
                </template>
              </v-table>
            </v-col>
            <!-- <div class="vertical-line"></div> -->
            <v-col cols="6" class="text-center detail-right pa-0">
              <p v-text="`Giờ Hoàng Đạo`" class="text-lime text-darken-4"></p>
              <v-table
                density="compact"
                class="bg-none bd-none text-deep-purple text-lighten-2"
              >
                <template v-slot:default>
                  <tbody>
                    <tr v-for="(h, ih) in lunarDate.gioHoangDao" :key="ih">
                      <td v-text="`${h.name}`"></td>
                      <td v-text="`${h.hour}`"></td>
                    </tr>
                  </tbody>
                </template>
              </v-table>
            </v-col>
            <!-- -------------------------- -->
            <v-col cols="12" class="text-justify">
              <p class="text-center text-h6 pt-2 mb-0 text-lime text-darken-1">
                Giờ Xuất Hành
              </p>
              <v-row class="mt-2">
                <v-col
                  cols="4"
                  v-for="(g, gindex) in lunarDate.gioXuatHanh"
                  :key="gindex"
                  class="text-center pa-1"
                >
                  <div
                    class="go-hour pb-1"
                    :class="`${g.status === 'tốt' ? 'good' : 'bad'}`"
                  >
                    <div class="title py-2" v-text="g.name"></div>
                    <div class="content-hour py-2">
                      <p
                        v-for="(h, hindex) in g.hours"
                        :key="hindex"
                        v-text="h"
                      ></p>
                    </div>
                    <div class="status grey lighten-4 mx-2 mb-1">
                      <p v-text="g.status" class="py-1 ma-0"></p>
                    </div>
                  </div>
                </v-col>
              </v-row>
            </v-col>
            <v-col cols="12" class="text-justify">
              <p
                class="text-center text-h6 pt-2 mb-0 text-orange text-darken-4"
              >
                Ngũ hành
              </p>
              <!-- <p v-html="lunarDate.nguHanh"></p> -->
              <div
                class="pt-3 pb-1 border-b border-error"
                v-for="(o, oindex) in lunarDate.nguHanh"
                :key="oindex"
              >
                <b v-text="`${o.name}:`"></b>
                <p v-text="o.text" class="pl-3"></p>
              </div>
              <v-table
                density="compact"
                class="bg-none text-grey text-grey-darken-3 d-none"
              >
                <template v-slot:default>
                  <tbody>
                    <tr v-for="(o, oindex) in lunarDate.nguHanh" :key="oindex">
                      <td class="mw-100px">
                        <b v-html="o.name"></b>
                      </td>
                      <td v-html="o.text" class="py-2"></td>
                    </tr>
                  </tbody>
                </template>
              </v-table>
            </v-col>
            <v-col cols="12" class="text-justify">
              <p class="text-center text-h6 pt-2 mb-0 text-blue text-lighten-1">
                Cát Thần
              </p>
              <!-- <p v-html="lunarDate.catThan"></p> -->
              <v-chip
                v-for="(c, cindex) in lunarDate.catThan"
                :key="cindex"
                class="ma-1 bg-grey-lighten-3"
                color="green-lighten-1"
                v-text="c"
              >
              </v-chip>

              <!-- text-color="white" -->
            </v-col>
            <v-col cols="12" class="text-justify">
              <p class="text-center text-h6 pt-2 mb-0 text-green text-darken-3">
                Việc nên làm
              </p>
              <p v-html="lunarDate.nghiSu"></p>
            </v-col>
            <v-col cols="12" class="text-justify">
              <p
                class="text-center text-h6 pt-2 mb-0 text-orange text-darken-3"
              >
                Hung Thần
              </p>
              <!-- <p v-html="lunarDate.catThan"></p> -->
              <v-chip
                v-for="(c, cindex) in lunarDate.hungThan"
                :key="cindex"
                class="ma-1"
                color="blue-grey lighten-1"
                text-color="white"
                v-text="c"
              ></v-chip>
            </v-col>
            <v-col cols="12" class="text-justify">
              <p
                class="text-center text-h6 pt-2 mb-0 text-blue-grey text-lighten-1"
              >
                Việc kỵ
              </p>
              <p v-html="lunarDate.kiSu"></p>
            </v-col>
          </v-row>
        </v-sheet>
      </v-col>
    </v-row>
  </v-sheet>
</template>
