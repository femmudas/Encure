import { initRelayer, generateKeyPairRelayer, submitEncryptedData } from './zamaRelayerClient';
import { initZama, generateKeyPair, encryptJSON } from './zamaClient';

import React, { useState } from 'react';
import axios from 'axios';

/**
 * IMPORTANT:
 * Client-side must generate keypair and encrypt data before upload.
 * This scaffold includes placeholders for key generation & encryption using Zama client SDK.
 * Replace TODOs with actual implementations.
 */

export default function App() {
  const [file, setFile] = useState<File|null>(null);
  const [jobId, setJobId] = useState<string|null>(null);

  async function handleKeyGen() { await initRelayer(); const kp = await generateKeyPairRelayer(); console.log('kp', kp); alert('Keypair generated (placeholder)');
    await initZama(); const kp = await generateKeyPair(); console.log('Generated keypair (placeholder)', kp); alert('Keypair generated (placeholder). Check console for keys.');
    alert('TODO: generate client-side keypair (replace with actual implementation)');
  }

  async function handleUpload() {
    if (!file) return alert('Select a file first');
    // TODO: encrypt file locally before uploading using Zama client SDK (or use relayer to accept raw json and handle encryption).
    alert('TODO: encrypt file locally before upload');
    const form = new FormData();
    form.append('file', file);
    form.append('userId', 'demo_user');
    const res = await axios.post('/api/v1/data/upload', form, { headers: {'Content-Type': 'multipart/form-data'} });
    const blobId = res.data.blobId;
    const r = await axios.post('/api/v1/analysis/start', { userId: 'demo_user', blobId, analysisType: 'mean' });
    setJobId(r.data.jobId);
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Encure Demo (Scaffold)</h1>
      <button onClick={handleKeyGen}>Generate Keypair (client)</button>
      <div style={{ marginTop: 12 }}>
        <input type='file' onChange={(e)=> setFile(e.target.files?.[0] || null)} />
      </div>
      <div style={{ marginTop: 12 }}>
        <button onClick={handleUpload}>Encrypt & Upload (placeholder)</button>
      </div>
      {jobId && <div style={{ marginTop: 12 }}>Job started: {jobId}</div>}
    </div>
  );
}
