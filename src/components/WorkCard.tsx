import Link from "next/link";
import type { Work } from "@/data/works";
import { HoverVideoMedia } from "@/components/HoverVideoMedia";
import { ProjectOutline } from "@/components/ProjectOutline";

type WorkCardProps = {
  work: Work;
  priority?: boolean;
  index?: number;
  className?: string;
};

export function WorkCard({ work, priority = false, index, className = "" }: WorkCardProps) {
  const frame = index === undefined ? null : String(index + 1).padStart(2, "0");
  const badgeText = work.previewVideo
    ? `VIDEO · ${work.duration.replace("作品节选", "").trim() || "PREVIEW"}`
    : work.gallery.length > 0
      ? `GALLERY · ${work.gallery.length}P`
      : undefined;

  return (
    <article className={`work-card ${className}`.trim()}>
      <Link href={`/works/${work.slug}/`} className="work-image" aria-label={work.title}>
        {work.cover ? (
          <HoverVideoMedia
            className="work-image__inner"
            cover={work.cover}
            alt={work.title}
            previewVideo={work.previewVideo}
            priority={priority}
            frameLabel={frame}
            badgeText={badgeText}
          />
        ) : (
          <ProjectOutline label="我的制作环节" steps={work.responsibilities} />
        )}
      </Link>
      <div className="work-meta">
        <p className="eyebrow">{work.category}</p>
        <h3><Link href={`/works/${work.slug}/`}>{work.title}</Link></h3>
        <p>{work.summary}</p>
        <div>
          <span>{work.previewVideo || work.gallery.length ? work.duration : "项目记录"}</span>
          <Link className="text-link" href={`/works/${work.slug}/`}>查看详情 <b>↗</b></Link>
        </div>
      </div>
    </article>
  );
}
