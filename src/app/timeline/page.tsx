import { TimelineGate } from "@/components/TimelineGate";
import { SubpageHero } from "@/components/SubpageHero";
import { assetUrl } from "@/lib/assets";
import { hasLocalAsset } from "@/lib/local-media";

export const metadata = { title: "简历档案", robots: { index: false, follow: false } };

export default function TimelinePage() {
  const background = "/assets/generated/page-timeline-background.webp";
  const localArchive = "/development.local.enc.json";
  const archive = hasLocalAsset(localArchive) ? localArchive : "/development.enc.json";

  return (
    <>
      <SubpageHero
        eyebrow="PROTECTED ARCHIVE"
        title="简历与发展档案"
        description="此页面受密码保护。输入访问密码后可查看完整职业发展时间轴并下载新版 A4 简历 PDF。"
        image="/assets/generated/page-hero-timeline.webp"
        alt="工作台上的个人影像档案"
        className="subpage-hero--development"
      />
      <TimelineGate
        archiveUrl={assetUrl(archive)}
        background={hasLocalAsset(background) ? assetUrl(background) : undefined}
      />
    </>
  );
}
