import {Worker} from 'worker_threads';
import('./async');
console.log('Server started');

const worker = new Worker(new URL('./worker.ts', import.meta.url));
