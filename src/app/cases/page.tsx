import { CaseCard } from "@/components/CaseCard";
import { SubpageHero } from "@/components/SubpageHero";
import { cases } from "@/data/cases";

export const metadata = { title: "AI 工作流与案例" };

export default function CasesPage() {
  return (
    <>
      <SubpageHero
        eyebrow="AI WORKFLOWS & CASES"
        title="AI 工作流与实践案例"
        description="围绕全本地混剪流水线、口播 Agent + Skill 编排、企业新媒体 AI 落地赋能，以及垂直 IP 孵化与直播间搭建的真实工程与业务实践。"
        image="/assets/generated/page-hero-cases.webp"
        alt="暗色工作台与内容生产流程系统墙"
      />
      <section className="page page--after-hero">
        <div className="case-index">
          {(["AI 工作流", "内容 IP", "直播间搭建"] as const).map((category) => {
            const items = cases.filter((item) => item.category === category);
            return (
              <section key={category}>
                <div className="category-heading">
                  <p className="eyebrow">{category === "AI 工作流" ? "AI ENGINEERING" : "VISUAL PRACTICE"}</p>
                  <h2>{category}</h2>
                </div>
                <div className="case-grid">
                  {items.map((item, index) => (
                    <CaseCard item={item} key={item.id} index={index} priority={category === "AI 工作流" && index < 2} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
    </>
  );
}
