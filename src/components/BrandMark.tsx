import { brandIconUrl } from "@/lib/assets";

export function BrandMark() {
  return (
    <svg className="studio-mark" width="36" height="36" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <use href={`${brandIconUrl}#ralph-mark`} />
    </svg>
  );
}
