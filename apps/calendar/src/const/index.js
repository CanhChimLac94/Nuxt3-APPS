export const METHODS = {
  POST: 'POST',
  GET: 'GET',
  UPDATE: 'UPDATE',
  PUT: 'PUT'
}

export const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
}

export const cloneVariable = (cloneObject, targetObject) => {
  if (!cloneObject || !targetObject) {
    return;
  }
  for (const p in cloneObject) {
    const typeofC = typeof cloneObject[p], typeofT = typeof targetObject[p];
    const typeObj = 'object';
    if (typeofC === typeObj && typeofT === typeObj) {
      cloneVariable(cloneObject[p], targetObject[p]);
    } else {
      try {
        targetObject[p] = cloneObject[p];
      } catch (error) { }
    }
  }
}

function Page(component) {
  return defineAsyncComponent(() => component)
};
// const PAGE_MAIN = new Page(import("~/components/main.vue"));
// export const Test_page = new Page(import('~/components/page'));

export const PAGES = {
  MAIN: new Page(import("~/components/main.vue")),
  // DETAIL: new Page(import('~/components/detail.vue')),
  // DETAIL2: new Page(import('~/components/detail2.vue')),
};

// import theme01 from `~/assets/images/anhlich_001.jpg`;

export const THEMES = {
  "01": await import(`~/assets/images/anhlich_001.jpg`).then(response => response.default)
  // "01": import.meta.glob(`~/assets/images/anhlich_001.jpg`),
}
