export * from '~/const/config';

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
