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
            v-text="`Tháng: ${currentMonth}`"
            class="blue-grey--text text--darken-1"
          ></span>
        </button>
        <v-spacer />
        <v-btn fab icon top right></v-btn>
      </v-col>
    </v-row>
    <v-row class="fill-height">
      <v-col cols="12" class="fill-height text-center">
        <p v-html="selectedDay" class="grey--text text--darken-1 text-h1"></p>
        <p
          v-html="`${lunarDate.thuTrongTuan}`"
          class="indigo--text text--darken-4 text-h3"
        ></p>
      </v-col>
      <v-col cols="12">
        <v-sheet width="100%" class="al-detail">
          <v-row class="detail-contents ma-0 py-1">
            <v-col cols="6" class="text-center detail-left pa-0">
              <p
                v-text="`${lunarDate.day}`"
                class="text-h2 orange--text text-darken-4"
              ></p>

              <v-simple-table class="bg-none bd-none">
                <template v-slot:default>
                  <tbody class="light-green--text text--darken-4">
                    <tr>
                      <td>Ngày</td>
                      <td colspan="2" class="text-h6">
                        <span
                          v-text="`${lunarDate.tenNgay}`"
                          class="blue-grey--text text--darken-1"
                        ></span>
                      </td>
                    </tr>
                    <tr>
                      <td v-text="'Tháng'"></td>
                      <td
                        v-text="`${lunarDate.month}`"
                        class="deep-purple--text text--darken-4 text-h6"
                      ></td>
                      <td v-text="`${lunarDate.tenThang}`"></td>
                    </tr>
                    <tr class="deep-orange--text text--darken-4">
                      <td v-text="`${lunarDate.year}`" class="text-h5"></td>
                      <td
                        v-text="`${lunarDate.tenNam}`"
                        colspan="2"
                        class="text-h5"
                      ></td>
                    </tr>
                  </tbody>
                </template>
              </v-simple-table>
            </v-col>
            <!-- <div class="vertical-line"></div> -->
            <v-col cols="6" class="text-center detail-right pa-0">
              <p v-text="`Giờ Hoàng Đạo`" class="lime--text text--darken-4"></p>
              <v-simple-table
                dense
                class="bg-none bd-none deep-purple--text text--lighten-2 "
              >
                <template v-slot:default>
                  <tbody>
                    <tr v-for="(h, ih) in lunarDate.gioHoangDao" :key="ih">
                      <td v-text="`${h.name}`"></td>
                      <td v-text="`${h.hour}`"></td>
                    </tr>
                  </tbody>
                </template>
              </v-simple-table>
            </v-col>
            <v-col cols="12" class="text-center">
              <span>Việc nên làm</span>
            </v-col>
          </v-row>
        </v-sheet>
      </v-col>
    </v-row>
  </v-sheet>
</template>
<script>
import calendarService from '../services/calendar.service'
export default {
  mixins: [calendarService],
  data() {
    return {
      lunarDate: {},
    }
  },
  methods: {
    init() {
      this.lunarDate = this.layLichAm(
        this.selectedDay,
        this.currentMonth,
        this.currentYear
      )
    },
  },
  mounted() {
    this.init()
  },
}
</script>