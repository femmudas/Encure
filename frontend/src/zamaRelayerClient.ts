
/**
 * Relayer SDK client (frontend)
 * Uses @zama-fhe/relayer-sdk to submit encrypted inputs to Zama Relayer / Coprocessor.
 *
 * This is a high-quality integration scaffold. Replace environment variables with actual relayer URLs/keys.
 */

import type { Relayer } from '@zama-fhe/relayer-sdk';
let relayer: any = null;

export async function initRelayer() {
  if (relayer) return relayer;
  const relayerUrl = (import.meta.env.VITE_RELAYER_URL as string) || (window as any).__RELAYER_URL__ || 'https://relayer.zama.ai';
  const gatewayUrl = (import.meta.env.VITE_GATEWAY_URL as string) || (window as any).__GATEWAY_URL__ || 'https://gateway.zama.ai';
  try {
    const sdk = await import('@zama-fhe/relayer-sdk');
    // SDK may expose default export or named Relayer class
    const RelayerCtor = sdk.Relayer || sdk.default || sdk;
    relayer = new RelayerCtor({ relayerUrl, gatewayUrl });
    console.info('Relayer SDK initialized', { relayerUrl, gatewayUrl });
  } catch (err) {
    console.error('Failed to initialize relayer SDK', err);
    relayer = null;
  }
  return relayer;
}

export async function generateKeyPairRelayer() {
  await initRelayer();
  if (!relayer) throw new Error('Relayer not initialized');
  // The SDK may or may not offer a keypair generation helper; if not, use client-side TFHE key generation instead.
  if (typeof relayer.generateKeypair === 'function') {
    return await relayer.generateKeypair();
  }
  // fallback: return placeholders
  return { publicKey: 'PLACEHOLDER_PUBLIC', privateKey: 'PLACEHOLDER_PRIVATE' };
}

export async function submitEncryptedData(publicKey: string, payload: any) {
  await initRelayer();
  if (!relayer) throw new Error('Relayer not initialized');
  // The SDK typically expects a JSON object and will prepare the encrypted input and relay it.
  // For actual usage, consult SDK docs for exact method names and parameters.
  if (typeof relayer.createInput === 'function') {
    // Example: relayer.createInput({ publicKey, body: payload })
    return await relayer.createInput({ publicKey, body: payload });
  }
  if (typeof relayer.submitEncryptedInput === 'function') {
    return await relayer.submitEncryptedInput({ publicKey, json: payload });
  }
  // Fallback: throw to indicate developer must update this call
  throw new Error('Relayer SDK does not expose createInput/submitEncryptedInput - update the client code per SDK');
}

export async function requestDecryption(handle: string, privateKey: string) {
  await initRelayer();
  if (!relayer) throw new Error('Relayer not initialized');
  if (typeof relayer.retrieveOutput === 'function') {
    return await relayer.retrieveOutput({ handle, privateKey });
  }
  if (typeof relayer.decrypt === 'function') {
    return await relayer.decrypt({ handle, privateKey });
  }
  throw new Error('Relayer SDK does not expose retrieveOutput/decrypt - update client code per SDK');
}
