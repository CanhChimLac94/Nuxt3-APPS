import { readdirSync } from 'fs'
const bcrypt = require('bcrypt');
const salt = bcrypt.genSaltSync(11);

export * from '@/helper/const';

export const log = (...args) => {
  console.log("\x1b[34m", "DEBUG:", "\x1b[36m", ...args, "\x1b[0m");
}

export const getDirectories = source =>
  readdirSync(source, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

export const LoadModules = (source, fileFilter?, _moduleNameFilter?) => {
  if (!fileFilter || 'function' !== typeof fileFilter) {
    fileFilter = f => f.endsWith('.module.js');
  }
  return readdirSync(source)
    .filter(fileFilter)
    .reduce((loadedModules, file) => {
      const DModule = require(`${source}/${file}`);
      if (_moduleNameFilter) {
        return [
          ...loadedModules,
          DModule[_moduleNameFilter]
        ];
      }
      return [
        ...loadedModules,
        ...Object.keys(DModule).map(key => DModule[key])
      ];
    }, []);
}

export const getEncodePassword = (password) => {
  return bcrypt.hashSync(password, salt);
}
