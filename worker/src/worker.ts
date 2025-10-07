
import { Worker } from 'bullmq';
import IORedis from 'ioredis';
import { processJob } from './compute';

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');

const worker = new Worker('analysis', async (job) => {
  console.log('Processing job', job.id, job.name, job.data);
  try {
    const res = await processJob(job.data);
    console.log('Job finished', res);
  } catch (err) {
    console.error('Job failed', err);
    throw err;
  }
}, { connection });

worker.on('failed', (job, err) => {
  console.error('Job failed', job.id, err);
});
