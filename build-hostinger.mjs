import { spawnSync } from 'node:child_process';
import { cpSync, existsSync } from 'node:fs';
const build = spawnSync(process.execPath, [process.env.npm_execpath, 'run', 'build', '--prefix', 'apps/web'], {
  stdio: 'inherit',
  env: { ...process.env, TFRA_STATIC: '1', VITE_TFRA_STATIC: '1' }
});
if (build.status !== 0) process.exit(build.status ?? 1);
const client = 'dist/hostinger/client';
if (!existsSync(client + '/index.html')) throw Error('Missing static homepage');
cpSync('hostinger.htaccess', client + '/.htaccess');
console.log('Static website ready in ' + client);
