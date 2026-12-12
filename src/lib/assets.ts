import { site } from "@/config/site";

export function assetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${site.basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

export const brandIconUrl = assetUrl("/favicon.svg?v=2");
