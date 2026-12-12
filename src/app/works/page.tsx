import { SubpageHero } from "@/components/SubpageHero";
import { WorksGrid } from "@/components/WorksGrid";
import { works } from "@/data/works";
import { localWork } from "@/lib/local-media";

export const metadata = { title: "影像作品" };

export default function WorksPage() {
  const availableWorks = works.map(localWork);
  const description = availableWorks.some((work) => work.previewVideo)
    ? "10 年+ 商业视觉制作、后期包装、静态摄影与直播间搭建实拍记录。桌面端悬停视频卡片即可静音预览。"
    : "浏览商业影像、后期包装、静态摄影与直播间搭建项目，了解每个项目的执行与视觉把控。";

  return (
    <>
      <SubpageHero
        eyebrow="VISUAL ARCHIVE"
        title="影像作品"
        description={description}
        image="/assets/generated/page-hero-works.webp"
        alt="Ralph Studio 在剪辑工作台检查拍摄设备"
        className="subpage-hero--works"
      />
      <section className="page page--works page--after-hero">
        <WorksGrid works={availableWorks} />
      </section>
    </>
  );
}
