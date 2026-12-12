"use client";

import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/assets";
import { decodeBase64, openDevelopment, type DevelopmentContent } from "@/lib/development";

const storageKey = `ralph-studio:${assetUrl("/timeline/")}:access-key`;

function readSessionKey() {
  try { return sessionStorage.getItem(storageKey); } catch { return null; }
}

function rememberKey(value: string | null) {
  try {
    if (value) sessionStorage.setItem(storageKey, value);
    else sessionStorage.removeItem(storageKey);
  } catch { /* Unlocking still works when the browser disables session storage. */ }
}

function ResumePanel({ content, onLock }: { content: DevelopmentContent; onLock: () => void }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const pdf = new Blob([decodeBase64(content.pdf)], { type: "application/pdf" });
    const href = URL.createObjectURL(pdf);
    setUrl(href);
    return () => URL.revokeObjectURL(href);
  }, [content.pdf]);

  return (
    <section className="resume-panel" aria-labelledby="resume-heading">
      <div className="resume-panel__details">
        <p className="eyebrow">PDF · A4</p>
        <h2 id="resume-heading">个人简历表</h2>
        <p>{content.resumeNote}</p>
        <div className="portfolio-actions">
          {url && <a className="button button--primary" href={url} download="Ralph-Studio-个人简历.pdf">下载简历 PDF <span aria-hidden="true">↓</span></a>}
          <button className="lock-action" type="button" onClick={onLock}>重新锁定</button>
        </div>
      </div>
      <figure className="resume-paper">
        <img src={`data:image/png;base64,${content.preview}`} alt="个人简历 PDF 首页预览，A4 纵向排版" />
      </figure>
    </section>
  );
}

export function TimelineGate({ archiveUrl, background }: { archiveUrl: string; background?: string }) {
  const [content, setContent] = useState<DevelopmentContent | null>(null);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const passwordInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    async function restore() {
      try {
        const sessionKey = readSessionKey();
        if (sessionKey) {
          const result = await openDevelopment(archiveUrl, { sessionKey });
          if (active) setContent(result.content);
        }
      } catch {
        if (active) rememberKey(null);
      } finally {
        if (active) setBusy(false);
      }
    }
    void restore();
    return () => { active = false; };
  }, [archiveUrl]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await openDevelopment(archiveUrl, { password: value });
      rememberKey(result.sessionKey);
      setValue("");
      setContent(result.content);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "暂时无法解锁，请重试。");
    } finally {
      setBusy(false);
    }
  }

  function lock() {
    rememberKey(null);
    setContent(null);
    setError("");
    requestAnimationFrame(() => passwordInput.current?.focus());
  }

  if (!content) return (
    <section className="timeline-gate page page--after-hero">
      <div className="timeline-gate__inner">
        <h2>凭密码查看</h2>
        <p>输入访问密码，即可查看个人经历并下载简历。</p>
        <form onSubmit={submit}>
          <label htmlFor="timeline-password">访问密码</label>
          <div>
            <input ref={passwordInput} id="timeline-password" type="password" value={value} onChange={(event) => setValue(event.target.value)} autoComplete="current-password" aria-describedby="timeline-error" required />
            <button className="button button--primary" type="submit" disabled={busy}>解锁查看</button>
          </div>
          <p className="timeline-gate__error" id="timeline-error" aria-live="polite">{error}</p>
        </form>
      </div>
    </section>
  );

  return (
    <div className="development-content">
      <ResumePanel content={content} onLock={lock} />
      <section className="timeline-page timeline-page--with-background" style={background ? { "--timeline-image": `url("${background}")` } as CSSProperties : undefined} aria-labelledby="timeline-heading">
        <h2 id="timeline-heading">个人发展时间轴</h2>
        <div className="timeline-list">
          {content.timeline.map((item, index) => (
            <article className={`timeline-item${item.relation ? " timeline-item--parallel" : ""}`} key={item.time}>
              <div className="timeline-item__time">{item.time}</div>
              <div className="timeline-item__marker" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-item__content">
                <p className="eyebrow">{item.role}</p>
                {item.relation && <span className="timeline-item__relation">{item.relation}</span>}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
