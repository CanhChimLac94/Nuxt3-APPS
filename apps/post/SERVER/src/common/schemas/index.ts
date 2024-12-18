import { LoadModules } from '@/helper'
export default LoadModules(`${__dirname}`, file => file.endsWith('.module.js'));
