const { spawn } = require('child_process');

const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const isWindows = process.platform === 'win32';

function startProcess(label, args) {
  const child = spawn(npmCmd, args, {
    stdio: 'inherit',
    shell: isWindows
  });

  child.on('error', (err) => {
    console.error(`[${label}] failed to start:`, err.message);
  });

  return child;
}

const serverProc = startProcess('api-server', ['run', 'start:server']);
const webProc = startProcess('react-app', ['start']);

let shuttingDown = false;
function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;
  if (!serverProc.killed) serverProc.kill();
  if (!webProc.killed) webProc.kill();
  process.exit(code);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

serverProc.on('exit', (code) => {
  if (!shuttingDown && code && code !== 0) shutdown(code);
});

webProc.on('exit', (code) => {
  if (!shuttingDown) shutdown(code || 0);
});
