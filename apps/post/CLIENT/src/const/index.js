export * from '~/const/config';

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
