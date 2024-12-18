import { log, LoadModules, getDirectories } from '@/helper'

const allModules = getDirectories(`${__dirname}`)
  .reduce((loadedModules, module) => {
    return [
      ...loadedModules,
      ...LoadModules(`${__dirname}/${module}`, file => file.endsWith('.module.js')),
    ];
  }, []);

export default allModules;
