import { log, LoadModules } from '@/helper'

const ext = '.module.js';
const allModules = LoadModules(`${__dirname}`, file => file.endsWith(ext));

export default allModules;
