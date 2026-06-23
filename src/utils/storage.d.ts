export function byteSize(str: string): number;
export function safeLocalSet(
  key: string,
  value: any,
  maxBytes: number
): { ok: boolean; size: number };
export function safeLocalGet(key: string): any | null;
export function safeLocalRemove(key: string): void;
