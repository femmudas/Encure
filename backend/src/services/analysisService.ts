
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');
const queue = new Queue('analysis', { connection });

export async function startAnalysis(userId: string, blobId: string, analysisType: string) {
  const jobId = `job_${Date.now()}`;
  await queue.add('run-analysis', { jobId, userId, blobId, analysisType });
  return jobId;
}
