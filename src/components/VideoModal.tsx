"use client";

import { useState } from "react";
import { MediaDialog } from "@/components/MediaDialog";
import { assetUrl } from "@/lib/assets";

export function VideoPreview({ cover, title, source }: { cover: string; title: string; source?: string }) {
  const [open, setOpen] = useState(false);

  if (!source) {
    return (
      <div className="media-pending">
        {cover && <img src={assetUrl(cover)} alt={`${title} 预览封面`} loading="lazy" />}
        <span>作品节选待补充</span>
      </div>
    );
  }

  return (
    <>
      <button type="button" className="media-play" onClick={() => setOpen(true)}>
        {cover && <img src={assetUrl(cover)} alt={`${title} 封面`} loading="lazy" />}
        <span>播放作品节选</span>
      </button>
      {open && (
        <MediaDialog label={`${title} 视频播放`} closeLabel="关闭视频" onDismiss={() => setOpen(false)}>
          <video controls autoPlay playsInline src={assetUrl(source)}>你的浏览器不支持视频播放。</video>
        </MediaDialog>
      )}
    </>
  );
}
