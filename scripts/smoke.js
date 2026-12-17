import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const port = 4198;
const origin = 'http://127.0.0.1:' + port;
const server = spawn(process.execPath, ['server.js'], {
  cwd: projectRoot,
  env: { ...process.env, PORT: String(port) },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let serverOutput = '';
server.stdout.on('data', (chunk) => { serverOutput += chunk.toString(); });
server.stderr.on('data', (chunk) => { serverOutput += chunk.toString(); });

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const request = async (path) => {
  const response = await fetch(origin + path);
  if (!response.ok) throw new Error(path + ' returned HTTP ' + response.status);
  return { response, body: await response.text() };
};

try {
  let ready = false;
  for (let attempt = 0; attempt < 25; attempt += 1) {
    if (server.exitCode !== null) throw new Error('Local server exited early: ' + serverOutput);
    try {
      const response = await fetch(origin + '/');
      if (response.ok) { ready = true; break; }
    } catch {}
    await pause(120);
  }
  if (!ready) throw new Error('Local server did not start: ' + serverOutput);

  const [home, app, css, demoData] = await Promise.all([
    request('/'),
    request('/src/app.js'),
    request('/styles.css'),
    request('/src/data.js'),
  ]);
  if (!home.body.includes('id="app"') || !home.body.includes('src/app.js')) throw new Error('Landing entry HTML is incomplete.');
  if (!app.body.includes('function overviewPage') || !app.body.includes('function recoveryPage')) throw new Error('Workspace modules are missing.');
  if (!css.body.includes('prefers-reduced-motion') || !css.body.includes('max-width: 700px')) throw new Error('Responsive or reduced-motion styles are missing.');
  if (!demoData.body.includes('OP-2418') || !demoData.body.includes('Revenue Recovery')) throw new Error('Demonstration data is missing.');
  console.log('HTTP smoke check passed: landing, app modules, styles and demo data.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  server.kill();
}

