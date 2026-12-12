type TimelineItem = { time: string; title: string; role: string; text: string; relation?: string };
export type DevelopmentContent = { timeline: TimelineItem[]; resumeNote: string; pdf: string; preview: string };
type Archive = { iterations: number; salt: string; iv: string; ciphertext: string };
type Credentials = { password: string } | { sessionKey: string };

export function decodeBase64(value: string) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

export async function openDevelopment(archiveUrl: string, credentials: Credentials) {
  if (!globalThis.crypto?.subtle) throw new Error("请通过 localhost 或 HTTPS 打开此页，以便在浏览器中解锁。");
  const response = await fetch(archiveUrl, { cache: "no-cache" }).catch(() => null);
  if (!response?.ok) throw new Error("暂时无法读取个人发展资料，请刷新后重试。");
  const archive: Archive = await response.json();
  let rawKey: Uint8Array<ArrayBuffer>;
  if ("password" in credentials) {
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(credentials.password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({
      name: "PBKDF2", hash: "SHA-256", salt: decodeBase64(archive.salt), iterations: archive.iterations
    }, material, 256);
    rawKey = new Uint8Array(bits);
  } else {
    rawKey = decodeBase64(credentials.sessionKey);
  }
  const key = await crypto.subtle.importKey("raw", rawKey, "AES-GCM", false, ["decrypt"]);
  const cleartext = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decodeBase64(archive.iv) }, key, decodeBase64(archive.ciphertext)
  ).catch(() => { throw new Error("访问密码不正确，请重新输入。"); });
  const content: DevelopmentContent = JSON.parse(new TextDecoder().decode(cleartext));
  return { content, sessionKey: btoa(String.fromCharCode(...rawKey)) };
}
