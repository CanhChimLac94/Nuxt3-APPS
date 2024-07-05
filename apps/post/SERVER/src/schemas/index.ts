import { LoadModules } from '@/helper'

const allModules = LoadModules(`${__dirname}`, file => file.endsWith('.module.js'));

export default allModules;
