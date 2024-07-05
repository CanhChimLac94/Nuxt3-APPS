import { readdirSync } from 'fs'

export const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
}

export const getDirectories = source =>
  readdirSync(source, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

export const LoadModules = (source, filter) => getDirectories(source)
  .reduce((loadedModules, module) => {
    let files = readdirSync(`${source}/${module}`);
    if (!filter || 'function' !== typeof filter) {
      const ext = '.module.js';
      filter = f => f.endsWith(ext);
    }
    files = files.filter(filter);
    // if (filter && 'function' === typeof filter) {
    // }
    files.forEach(file => {
      const DModule = require(`${source}/${module}/${file}`);
      for (let moduleName in DModule) {
        loadedModules.push(DModule[moduleName]);
      }
    });
    return loadedModules;
  }, []);
