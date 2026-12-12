import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Work } from "@/data/works";

// Resolve media while rendering the static pages, using only this checkout.
export function hasLocalAsset(path?: string): path is string {
  return Boolean(path && existsSync(join(process.cwd(), "public", path)));
}

export function localWork(work: Work): Work {
  const gallery = work.gallery.filter(hasLocalAsset);
  return {
    ...work,
    cover: hasLocalAsset(work.cover) ? work.cover : gallery[0] ?? "",
    previewVideo: hasLocalAsset(work.previewVideo) ? work.previewVideo : undefined,
    duration: gallery.length > 0 && gallery.length < work.gallery.length
      ? `${gallery.length} 张项目图片`
      : work.duration,
    gallery
  };
}
