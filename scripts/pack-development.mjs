import { execFileSync } from "node:child_process";
import { randomBytes, randomUUID, webcrypto } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";

const source = new URL("../private/development/", import.meta.url);
const target = new URL("../public/development.local.enc.json", import.meta.url);
const temporary = new URL(`./development-${randomUUID()}.tmp`, target);
const iterations = 600_000;

async function readPassword() {
  // Keep interactive input out of terminal output and shell history.
  const silent = new Writable({ write(_data, _encoding, done) { done(); } });
  const input = createInterface({ input: process.stdin, output: silent, terminal: Boolean(process.stdin.isTTY) });
  if (process.stdin.isTTY) process.stdout.write("个人发展访问密码（输入不回显）：");
  try {
    const password = await input.question("");
    if (!password) throw new Error("访问密码不能为空。");
    return password;
  } finally {
    input.close();
    if (process.stdin.isTTY) process.stdout.write("\n");
  }
}

async function pack() {
  const profile = JSON.parse(await readFile(new URL("profile.json", source), "utf8"));
  if (!Array.isArray(profile.timeline) || typeof profile.resumeNote !== "string") {
    throw new Error("profile.json 需要包含 timeline 和 resumeNote。");
  }
  const pdfPath = fileURLToPath(new URL("resume.pdf", source));
  const pdf = await readFile(pdfPath);
  const preview = execFileSync("pdftoppm", ["-f", "1", "-l", "1", "-singlefile", "-scale-to", "1200", "-png", pdfPath], { maxBuffer: 16 * 1024 * 1024 });
  const password = await readPassword();
  const salt = randomBytes(16);
  const iv = randomBytes(12);
  const material = await webcrypto.subtle.importKey("raw", Buffer.from(password), "PBKDF2", false, ["deriveKey"]);
  const key = await webcrypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations, hash: "SHA-256" }, material,
    { name: "AES-GCM", length: 256 }, false, ["encrypt"]
  );
  const content = { timeline: profile.timeline, resumeNote: profile.resumeNote, pdf: pdf.toString("base64"), preview: preview.toString("base64") };
  const encrypted = await webcrypto.subtle.encrypt({ name: "AES-GCM", iv }, key, Buffer.from(JSON.stringify(content)));
  const archive = { iterations, salt: salt.toString("base64"), iv: iv.toString("base64"), ciphertext: Buffer.from(encrypted).toString("base64") };
  await writeFile(temporary, JSON.stringify(archive));
  await rename(temporary, target);
  console.log("已生成本地加密资料包。");
}

try {
  await pack();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await rm(temporary, { force: true });
}
