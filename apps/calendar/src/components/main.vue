<script setup lang="ts">
import { ref, computed } from "vue";
import { VCalendar } from "vuetify/labs/VCalendar";
import { PAGES, THEMES } from "~/const";
import lib from "~/libs/calendar_main_libs";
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
  const date = lib.AmLich(day, month, year);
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
</script>
<template>
  <v-sheet width="inherit" class="month-content text-grey-darken-1 bg-transparent">
    <v-row>
      <v-col class="px-4 d-flex">
        <v-btn icon @click="$refs.calendar.prev()" color="#757575">
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>
        <v-spacer />
        <div class="d-flex text-center current-month">
          <span class="pt-2" v-text="`Thg ${currentMonth}/${currentYear}`"></span>
        </div>
        <v-spacer />
        <v-btn icon @click="$refs.calendar.next()" color="#757575">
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
                <li>MON</li>
                <li>TUE</li>
                <li>WED</li>
                <li>THU</li>
                <li>FRI</li>
                <li>SAT</li>
                <li>SUN</li>
              </ul>
              <div class="weeks">
                <div class="first">
                  <span class="last-month">28</span>
                  <span class="last-month">29</span>
                  <span class="last-month">30</span>
                  <span class="last-month">31</span>
                  <span>01</span>
                  <span>02</span>
                  <span>03</span>
                </div>
                <div class="second">
                  <span>04</span>
                  <span>05</span>
                  <span class="event">06</span>
                  <span>07</span>
                  <span>08</span>
                  <span>09</span>
                  <span>10</span>
                </div>
                <div class="third">
                  <span>11</span>
                  <span>12</span>
                  <span>13</span>
                  <span>14</span>
                  <span class="active">15</span>
                  <span>16</span>
                  <span>17</span>
                </div>
                <div class="fourth">
                  <span>18</span>
                  <span>19</span>
                  <span>20</span>
                  <span>21</span>
                  <span>22</span>
                  <span>23</span>
                  <span>24</span>
                </div>
                <div class="fifth">
                  <span>25</span>
                  <span>26</span>
                  <span>27</span>
                  <span>28</span>
                  <span>29</span>
                  <span>30</span>
                  <span>31</span>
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
@import url('~/assets/scss/calendar.scss');
</style>
