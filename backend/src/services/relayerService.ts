
import dotenv from 'dotenv';
dotenv.config();

let RelayerSdk: any = null;
let relayer: any = null;

export async function initRelayerService() {
  if (relayer) return relayer;
  const relayerUrl = process.env.RELAYER_URL || 'https://relayer.zama.ai';
  const gatewayUrl = process.env.GATEWAY_URL || 'https://gateway.zama.ai';
  const apiKey = process.env.RELAYER_API_KEY || '';
  try {
    RelayerSdk = await import('@zama-fhe/relayer-sdk');
    const RelayerCtor = RelayerSdk.Relayer || RelayerSdk.default || RelayerSdk;
    relayer = new RelayerCtor({ relayerUrl, gatewayUrl, apiKey });
    console.info('Relayer service initialized', { relayerUrl, gatewayUrl });
  } catch (err) {
    console.error('Failed to initialize relayer SDK', err);
    relayer = null;
  }
  return relayer;
}

export async function submitEncryptedData(publicKey: string, payload: any) {
  await initRelayerService();
  if (!relayer) throw new Error('Relayer not initialized');
  if (typeof relayer.createInput === 'function') {
    return await relayer.createInput({ publicKey, body: payload });
  }
  if (typeof relayer.submitEncryptedInput === 'function') {
    return await relayer.submitEncryptedInput({ publicKey, json: payload });
  }
  throw new Error('Relayer SDK does not expose createInput/submitEncryptedInput - update the code per SDK docs');
}

export async function requestDecryption(handle: string, privateKey: string) {
  await initRelayerService();
  if (!relayer) throw new Error('Relayer not initialized');
  if (typeof relayer.retrieveOutput === 'function') {
    return await relayer.retrieveOutput({ handle, privateKey });
  }
  if (typeof relayer.decrypt === 'function') {
    return await relayer.decrypt({ handle, privateKey });
  }
  throw new Error('Relayer SDK does not expose retrieveOutput/decrypt - update the code per SDK docs');
}
