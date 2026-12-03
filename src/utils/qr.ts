import { qrToSvg as rawQrToSvg } from './qrCore.js';

export function qrToSvg(
  text: string,
  opts?: { margin?: number; dark?: string; light?: string }
): string {
  return rawQrToSvg(text, opts);
}
