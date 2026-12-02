import { copyFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node\:child_process';
import { fileURLToPath } from 'node\:url';
import path from 'node\:path';

const root = path.dirname(fileURLToPath(import.meta.url));

function run(cmd, args, cwd) {
    console.log(`${cmd} ${args.join(' ')} (${cwd})`);
    const res = spawnSync(cmd, args, { cwd: path.join(root, cwd), stdio: 'inherit' });
    if (res.status !== 0) {
        console.error(`ERROR : ${cmd} ${args.join(' ')}`);
        process.exit(res.status ?? 1);
    }
}
if (!existsSync(path.join(root, 'app/.env'))) {
    copyFileSync(path.join(root, 'app/.env.example'), path.join(root, 'app/.env'));
    console.log('app/.env created from app/.env.example');
} else {
    console.log('keep old .env');
}

run('bun', ['install'], '.');
run('uv', ['sync'], 'backend');
run('bun', ['install'], 'app');

console.log('Project setup, run it with "bun run dev"');