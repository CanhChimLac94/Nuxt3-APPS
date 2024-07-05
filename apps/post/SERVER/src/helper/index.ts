import { readdirSync } from 'fs'

export const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
}

export const getDirectories = source =>
  readdirSync(source, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

export const LoadModules = (source, filter?) => {
  if (!filter || 'function' !== typeof filter) {
    filter = f => f.endsWith('.module.js');
  }
  return readdirSync(source)
    .filter(filter)
    .reduce((loadedModules, file) => {
      const DModule = require(`${source}/${file}`);
      for (let moduleName in DModule) {
        loadedModules.push(DModule[moduleName]);
      }
      return loadedModules;
    }, []);
}
