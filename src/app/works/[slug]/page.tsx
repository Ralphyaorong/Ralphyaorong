import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageGallery } from "@/components/ImageLightbox";
import { VideoPreview } from "@/components/VideoModal";
import { works } from "@/data/works";
import { assetUrl } from "@/lib/assets";
import { localWork } from "@/lib/local-media";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps) {
  const { slug } = await params;
  return { title: works.find((item) => item.slug === slug)?.title ?? "作品" };
}

export default async function WorkDetail({ params }: WorkPageProps) {
  const { slug } = await params;
  const original = works.find((item) => item.slug === slug);
  if (!original) notFound();

  const work = localWork(original);
  const isVideo = work.category === "视频制作" || work.category === "视频包装";
  const playbackSource = original.externalVideoUrl ?? work.previewVideo;

  return (
    <article className="detail">
      <header className="detail-header">
        <p className="eyebrow">{work.category}</p>
        <h1>{work.title}</h1>
        <p>{work.summary}</p>
        <dl className="detail-meta-strip">
          <div>
            <dt>CATEGORY</dt>
            <dd>{work.category}</dd>
          </div>
          <div>
            <dt>MEDIA</dt>
            <dd>{original.externalVideoUrl ? "完整视频" : (playbackSource || work.gallery.length ? work.duration : "项目记录")}</dd>
          </div>
          <div>
            <dt>ROLE</dt>
            <dd>{work.responsibilities.join(" · ")}</dd>
          </div>
          <div>
            <dt>TOOLS</dt>
            <dd>{work.tools.join(" · ")}</dd>
          </div>
        </dl>
      </header>

      {(work.cover || playbackSource) && (
        <div className="detail-media">
          {isVideo
            ? <VideoPreview cover={work.cover} title={work.title} source={playbackSource} />
            : <img src={assetUrl(work.cover)} alt={work.title} />}
        </div>
      )}

      <section className="detail-section detail-columns">
        <div>
          <p className="eyebrow">RESPONSIBILITIES</p>
          <h2>我的职责</h2>
          <ul>{work.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <p className="eyebrow">TOOLS</p>
          <h2>使用工具与设备</h2>
          <div className="skill-tags">
            {work.tools.map((tool) => <span key={tool} className="tech-chip tech-chip--accent">{tool}</span>)}
          </div>
        </div>
      </section>

      {work.gallery.length > 0 && (
        <section className="detail-section">
          <p className="eyebrow">GALLERY</p>
          <h2>项目画面</h2>
          <ImageGallery images={work.gallery} alt={work.title} />
        </section>
      )}

      <Link className="back-link" href="/works/">← 返回影像作品列表</Link>
    </article>
  );
}
