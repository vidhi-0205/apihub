import { spawn } from 'node:child_process';
import path from 'node:path';

/**
 * Runs Next.js CLI with NEXT_TEST_WASM_DIR configured so environments where
 * native SWC binaries are blocked by Application Control use @next/swc-wasm-nodejs.
 */
const wasmDir = path.join(process.cwd(), 'node_modules', '@next', 'swc-wasm-nodejs');
const nextBin = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
const args = process.argv.slice(2);

const child = spawn(process.execPath, [nextBin, ...args], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_TEST_WASM_DIR: process.env.NEXT_TEST_WASM_DIR || wasmDir,
  },
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  }
  process.exit(code ?? 1);
});
