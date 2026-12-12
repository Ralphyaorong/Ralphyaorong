"use client";

import { useState } from "react";
import { MediaDialog } from "@/components/MediaDialog";
import { assetUrl } from "@/lib/assets";

export function ImageGallery({ images, alt }: { images: string[]; alt: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  if (!images.length) return null;

  return (
    <>
      <div className="gallery">
        {images.map((image, index) => (
          <button key={image} type="button" className="gallery-item" onClick={() => setSelected(image)}>
            <img src={assetUrl(image)} alt={`${alt}，图片 ${index + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {selected && (
        <MediaDialog label="图片预览" closeLabel="关闭图片预览" onDismiss={() => setSelected(null)}>
          <img src={assetUrl(selected)} alt={alt} />
        </MediaDialog>
      )}
    </>
  );
}
