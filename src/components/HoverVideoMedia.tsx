"use client";

import { useRef, useState } from "react";
import { assetUrl } from "@/lib/assets";

type HoverVideoMediaProps = {
  cover: string;
  alt: string;
  previewVideo?: string;
  priority?: boolean;
  badgeText?: string;
  frameLabel?: string | null;
  className?: string;
};

export function HoverVideoMedia({
  cover,
  alt,
  previewVideo,
  priority = false,
  badgeText,
  frameLabel,
  className = ""
}: HoverVideoMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);
  const [playing, setPlaying] = useState(false);

  function startPreview() {
    if (!previewVideo) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActivated(true);
    requestAnimationFrame(() => {
      const el = videoRef.current;
      if (!el) return;
      el.currentTime = 0;
      const attempt = el.play();
      if (attempt && typeof attempt.then === "function") {
        attempt.then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        setPlaying(true);
      }
    });
  }

  function stopPreview() {
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
    setPlaying(false);
  }

  return (
    <div
      className={`${className} ${playing ? "is-playing" : ""}`.trim()}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
    >
      <img
        src={assetUrl(cover)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      {previewVideo && activated && (
        <video
          ref={videoRef}
          src={assetUrl(previewVideo)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}
      {frameLabel && (
        <span className="work-image__frame" aria-hidden="true">
          FRAME {frameLabel}
        </span>
      )}
      {badgeText && (
        <span className="work-image__badge" aria-hidden="true">
          {playing ? "PREVIEWING" : badgeText}
        </span>
      )}
    </div>
  );
}
