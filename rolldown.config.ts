import { defineConfig } from 'rolldown';
import { dts } from 'rolldown-plugin-dts';

import { dependencies, devDependencies } from './package.json';

const libNames = [...Reflect.ownKeys(dependencies), ...Reflect.ownKeys(devDependencies)].filter(
   e => typeof e === 'string'
);

export default defineConfig([
   {
      external: [new RegExp(`^(${libNames.join('|')}|node:)`)],
      plugins: [dts({})],
      input: { main: './src/cli/main.ts', build: './src/build/mod.ts' },
      output: {
         //intro: '#!/usr/bin/env node\n', // Used to set a cli
         dir: './dist/',
         cleanDir: true,
      },
   },
]);
