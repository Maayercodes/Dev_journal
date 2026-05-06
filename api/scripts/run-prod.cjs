/* eslint-disable @typescript-eslint/no-require-imports */
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const candidates = [
  path.join(root, 'dist', 'main.js'),
  path.join(root, 'dist', 'src', 'main.js'),
];

const entry = candidates.find((p) => fs.existsSync(p));
if (!entry) {
  console.error(
    'Compiled app not found. Expected one of:\n  ' +
      candidates.join('\n  ') +
      '\nRun `npm run build` in the api folder, then try again.',
  );
  process.exit(1);
}

const r = spawnSync(process.execPath, [entry], { stdio: 'inherit', cwd: root });
process.exit(r.status === null ? 1 : r.status);
