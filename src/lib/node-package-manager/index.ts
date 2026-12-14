import { NPM } from './npm';
import { PNPM } from './pnpm';

export { NodePackageManager } from './base';

export const npm = new NPM();
export const pnpm = new PNPM();
