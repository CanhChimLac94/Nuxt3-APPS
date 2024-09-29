export const METHODS = {
  POST: "POST",
  GET: "GET",
  UPDATE: "UPDATE",
  PUT: "PUT",
};

export const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
};

export const cloneVariable = (cloneObject, targetObject) => {
  if (!cloneObject || !targetObject) {
    return;
  }
  for (const p in cloneObject) {
    const typeofC = typeof cloneObject[p],
      typeofT = typeof targetObject[p];
    const typeObj = "object";
    if (typeofC === typeObj && typeofT === typeObj) {
      cloneVariable(cloneObject[p], targetObject[p]);
    } else {
      try {
        targetObject[p] = cloneObject[p];
      } catch (error) {}
    }
  }
};

function Page(component) {
  return defineAsyncComponent(() => component);
}
// const PAGE_MAIN = new Page(import("~/components/main.vue"));
// export const Test_page = new Page(import('~/components/page'));

export const PAGES = {
  MAIN: new Page(import("~/components/main.vue")),
  // DETAIL: new Page(import('~/components/detail.vue')),
  // DETAIL2: new Page(import('~/components/detail2.vue')),
};

// import theme01 from `~/assets/images/anhlich_001.jpg`;

export const THEMES = {
  "01": await import(`~/assets/images/anhlich_001.jpg`).then(
    (response) => response.default
  ),
  // "01": import.meta.glob(`~/assets/images/anhlich_001.jpg`),
};

export function getDatesOfMonth(month, year) {
  const date = new Date();
  year ||= date.getFullYear();
  month ||= date.getMonth();
  const startDayOfMonth = new Date(`${year}/${month}/01`);
  const endDayOfMonth = new Date(`${year}/${month + 1}/0`);
  const dates = [];
  let daysOfWeek = [];

  let i = startDayOfMonth.getDay();
  let endDateLastMonth = new Date(`${year}/${month}/0`);
  let endDateOfLastMonth = endDateLastMonth.getDate();

  const createDate = (year, month, date, isLastMonth = false) => ({
    year,
    month,
    date,
    isLastMonth,
  });

  while (i > 0) {
    daysOfWeek.push(createDate(year, month - 1, endDateOfLastMonth - i, true));
    i--;
  }
  let w = 0;
  for (let d = startDayOfMonth.getDate(); d <= endDayOfMonth.getDate(); d++) {
    if (daysOfWeek.length >= 7) {
      dates[w] = daysOfWeek;
      daysOfWeek = [];
      w++;
    }
    daysOfWeek.push(createDate(year, month, d));
  }
  // const nextMonth =
  i = endDayOfMonth.getDay();
  let d = 1;
  while (i < 6) {
    daysOfWeek.push(createDate(year, month + 1, d++, true));
    i++;
  }
  if (daysOfWeek.length >= 0) {
    dates[w] = daysOfWeek;
  }

  return dates;
}
