import Link from "next/link";
import type { Case } from "@/data/cases";
import { ProjectOutline } from "@/components/ProjectOutline";
import { assetUrl } from "@/lib/assets";
import { hasLocalAsset } from "@/lib/local-media";

type CaseCardProps = { item: Case; priority?: boolean; index?: number };

export function CaseCard({ item, priority = false, index }: CaseCardProps) {
  const isWorkflow = item.category === "AI 工作流";
  const hasCover = hasLocalAsset(item.cover);
  const record = index === undefined ? null : String(index + 1).padStart(2, "0");

  return (
    <article className={`case-card${isWorkflow ? " case-card--workflow" : ""}`}>
      <Link href={`/cases/${item.slug}/`} className="case-card__media" aria-label={item.title}>
        {hasCover
          ? <img src={assetUrl(item.cover)} alt={item.title} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
          : <ProjectOutline label="执行流程" steps={item.process} />}
        {hasCover && isWorkflow && <span className="case-card__record" aria-hidden="true">SYSTEM RECORD {record ?? ""}</span>}
      </Link>
      <div>
        <p className="eyebrow">{item.category}</p>
        <h3><Link href={`/cases/${item.slug}/`}>{item.title}</Link></h3>
        <p>{item.summary}</p>
        {item.metrics && item.metrics.length > 0 && (
          <div className="case-card__metrics">
            {item.metrics.slice(0, 2).map((metric) => (
              <span key={metric.label} className="case-card__metric">
                <strong>{metric.value}</strong> {metric.label}
              </span>
            ))}
          </div>
        )}
        <dl className="case-card__route">
          <div>
            <dt>输入</dt>
            <dd>{item.input ?? "业务目标与现场素材"}</dd>
          </div>
          <div>
            <dt>核心结果</dt>
            <dd>{item.results[0] ?? "可复用的交付成果"}</dd>
          </div>
        </dl>
        <div className="case-card__stack">
          {item.tools.slice(0, 4).map((tool) => (
            <span key={tool} className={`tech-chip${isWorkflow ? " tech-chip--system" : ""}`}>{tool}</span>
          ))}
        </div>
        <Link className="text-link" href={`/cases/${item.slug}/`}>查看架构与详情 <b>↗</b></Link>
      </div>
    </article>
  );
}
