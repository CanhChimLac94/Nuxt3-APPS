<script setup lang="ts">
import { ref, computed } from "vue";
import { VCalendar } from "vuetify/labs/VCalendar";
import { PAGES, THEMES, getDatesOfMonth } from "~/const";
// import lib from "~/libs/lunarCalendar";
// import { mainStore } from '~/stores/main.store';

const store = mainStore();
const state = storeToRefs(store);

const { currentPage, currentTheme, currentMonth, currentYear, selectedDay } =
  state;

const type = ref("month");
const value = ref("2021-12-28");
const weekday = ref([1, 2, 3, 4, 5, 6, 0]);

// const mainBackground = () => {
//   return {
//     "background-image": `url(${currentTheme.src})`,
//   }
// };

const updateStore = store.update;

const layLichAm = (d, m, y) => {
  // return lib.AmLichFull(d, m, y);
};
const getLunarDayFromated = (day, month, year) => {
  // const date = lib.AmLich(day, month, year);
  return `${date.day}/${date.month}`;
};
const getEvents = ({ evt, start, end }) => {
  updateStore({
    currentMonth: start.month,
    currentYear: start.year,
  });
};
const showDetail = (obj) => {
  updateStore({
    selectedDay: obj.day,
    currentPage: PAGES.DETAIL2,
  });
};
const backToMain = () => {
  updateStore({
    currentPage: PAGES.MAIN,
  });
};

const d = new Date();
let month = ref(d.getMonth());
const datesOfMonth = computed(() => getDatesOfMonth(month.value + 1));

const getClassOfDay = (day) => {
  return {
    "last-month": day.isLastMonth,
    event: day.isEvent,
    active: day.month === d.getMonth() + 1 && d.getDate() === day.date,
  };
};
</script>
<template>
  <v-sheet
    width="inherit"
    class="month-content text-grey-darken-1 bg-transparent"
  >
    <v-row>
      <v-col class="px-4 d-flex">
        <v-btn icon @click="month--" color="#757575">
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
        <v-spacer />
        <div class="d-flex text-center current-month">
          <span
            class="pt-2"
            v-text="`${month + 1} - ${d.getFullYear()}`"
          ></span>
        </div>
        <v-spacer />
        <v-btn icon @click="month++" color="#757575">
          <v-icon>mdi-chevron-right</v-icon>
        </v-btn>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" class="">
        <div class="calendar">
          <div class="front">
            <div class="current-month">
              <ul class="week-days">
                <li>SUN</li>
                <li>MON</li>
                <li>TUE</li>
                <li>WED</li>
                <li>THU</li>
                <li>FRI</li>
                <li>SAT</li>
              </ul>
              <div class="weeks">
                <div class="week" v-for="w in datesOfMonth">
                  <div class="day" :class="getClassOfDay(day)" v-for="day in w">
                    <p v-text="day.date"></p>
                    <p v-text="day.date" class="text-right small"></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-sheet>
</template>

<style scoped lang="scss">
$sheet-background: none;
@import url("~/assets/scss/calendar.scss");
</style>
