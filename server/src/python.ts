import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SCRIPTS_DIR = resolve(__dirname, '../../python/scripts');

export function runPythonScript(script: string, args: string[]): Promise<unknown> {
  return new Promise((resolve_fn, reject) => {
    const proc = spawn('python3', [resolve(SCRIPTS_DIR, script), ...args]);

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (chunk: Buffer) => { stdout += chunk.toString(); });
    proc.stderr.on('data', (chunk: Buffer) => { stderr += chunk.toString(); });

    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(stderr || `Script exited with code ${code}`));
        return;
      }
      try {
        resolve_fn(JSON.parse(stdout));
      } catch {
        reject(new Error(`Invalid JSON from script: ${stdout}`));
      }
    });
  });
}
