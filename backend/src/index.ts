
import express from 'express';
import bodyParser from 'body-parser';
import multer from 'multer';
import dotenv from 'dotenv';
import { startAnalysis } from './services/analysisService';

import { submitEncryptedData, requestDecryption } from './services/relayerService';

import { uploadToStorage } from './services/storageService';

dotenv.config();
const app = express();
app.use(bodyParser.json());
const upload = multer({ dest: '/tmp/uploads' });

app.get('/health', (req, res) => res.json({ ok: true }));

app.post('/api/v1/data/upload', upload.single('file'), async (req, res) => {
  // IMPORTANT: client must upload encrypted file; backend just stores the blob
  const { userId } = req.body;
  if (!req.file) return res.status(400).json({ error: 'missing file' });
  const s3Key = await uploadToStorage(req.file.path, req.file.originalname);
  // store metadata in DB (omitted in scaffold)
  res.json({ ok: true, blobId: s3Key });
});

app.post('/api/v1/analysis/start', async (req, res) => {
  const { userId, blobId, analysisType } = req.body;
  const jobId = await startAnalysis(userId, blobId, analysisType);
  res.json({ ok: true, jobId });
});


app.post('/api/v1/encure/submit', async (req, res) => {
  const { publicKey, payload } = req.body;
  try {
    const relRes = await submitEncryptedData(publicKey, payload);
    res.json(relRes);
  } catch (err) {
    console.error('submit error', err);
    res.status(500).json({ error: 'relayer submit failed' });
  }
});

app.post('/api/v1/encure/decrypt', async (req, res) => {
  const { handle, privateKey } = req.body;
  try {
    const ct = await requestDecryption(handle, privateKey);
    res.json({ ciphertext: ct });
  } catch (err) {
    console.error('decrypt error', err);
    res.status(500).json({ error: 'relayer decrypt failed' });
  }
});

app.get('/api/v1/analysis/status/:jobId', async (req, res) => 
  // return job status from DB or queue (scaffold uses in-memory placeholder)
  res.json({ status: 'queued' });
});

app.get('/api/v1/analysis/result/:jobId', async (req, res) => {
  // Return a pre-signed URL to encrypted result (placeholder)
  res.json({ resultUrl: `https://example.com/results/${req.params.jobId}.enc` });
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Encure backend listening on ${port}`));
