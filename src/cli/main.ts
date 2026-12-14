import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { Build } from '../build/mod';

// build script
const script = await import(pathToFileURL(resolve('build.bapi.js')).href);

const build = new Build();

script.build(build);
