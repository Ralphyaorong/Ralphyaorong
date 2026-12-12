import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageGallery } from "@/components/ImageLightbox";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { cases } from "@/data/cases";
import { assetUrl } from "@/lib/assets";
import { hasLocalAsset } from "@/lib/local-media";

export function generateStaticParams() {
  return cases.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = cases.find((caseItem) => caseItem.slug === slug);
  return { title: item?.title ?? "案例" };
}

export default async function CaseDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = cases.find((caseItem) => caseItem.slug === slug);
  if (!item) notFound();

  const screenshots = item.screenshots.filter(hasLocalAsset);
  const isWorkflow = item.category === "AI 工作流";

  const processSection = (
    <section className="detail-section">
      <p className="eyebrow">PROCESS</p>
      <h2>执行链路与关键节点</h2>
      <ol className="process-list">
        {item.process.map((step, index) => (
          <li key={step}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step}
          </li>
        ))}
      </ol>
    </section>
  );

  return (
    <article className="detail case-detail">
      <header className="detail-header">
        <p className="eyebrow">{isWorkflow ? "AI WORKFLOW SYSTEM" : item.category}</p>
        <h1>{item.title}</h1>
        <p>{item.summary}</p>
        {item.metrics && item.metrics.length > 0 && (
          <div className="detail-metrics">
            {item.metrics.map((metric) => (
              <div key={metric.label} className="detail-metric">
                <span className="detail-metric__value">{metric.value}</span>
                <span className="detail-metric__label">{metric.label}</span>
              </div>
            ))}
          </div>
        )}
      </header>

      {item.architecture && item.architecture.length > 0 && (
        <section className="detail-section">
          <p className="eyebrow">SYSTEM ARCHITECTURE</p>
          <h2>核心系统架构</h2>
          <ol className="arch-pipeline">
            {item.architecture.map((node, index) => (
              <li key={node.title} className="arch-node">
                <span className="arch-node__index">NODE {String(index + 1).padStart(2, "0")}</span>
                <span className="arch-node__title">{node.title}</span>
                <span className="arch-node__note">{node.note}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="detail-section story">
        <div>
          <p className="eyebrow">THE PROBLEM</p>
          <h2>需要解决的问题</h2>
          <p>{item.problem}</p>
        </div>
        <div>
          <p className="eyebrow">SCENARIO &amp; SCOPE</p>
          <h2>适用场景与脱敏说明</h2>
          <p>{item.scenarios ?? "基于真实业务场景整理的脱敏架构记录，不公开涉及客户或内部保密信息。"}</p>
        </div>
      </section>

      {isWorkflow && item.input && (
        <section className="detail-section detail-columns">
          <div>
            <p className="eyebrow">INPUT</p>
            <h2>系统输入</h2>
            <p>{item.input}</p>
          </div>
          <div>
            <p className="eyebrow">OUTPUT</p>
            <h2>关键成果与输出</h2>
            <ul>
              {item.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {isWorkflow ? <RevealOnScroll className="workflow-sequence">{processSection}</RevealOnScroll> : processSection}

      {hasLocalAsset(item.flowchart) && (
        <section className="detail-section">
          <p className="eyebrow">FLOWCHART</p>
          <h2>系统流程图记录</h2>
          <div className="flowchart">
            <div className="flowchart__frame">
              <img src={assetUrl(item.flowchart)} alt={`${item.title} 流程图`} loading="lazy" />
            </div>
            <div className="flowchart__caption">
              <span>SYSTEM DIAGRAM · HORIZONTAL SCROLL SUPPORTED</span>
              <span>SANITIZED WORKFLOW VIEW</span>
            </div>
          </div>
        </section>
      )}

      {screenshots.length > 0 && (
        <section className="detail-section">
          <p className="eyebrow">SCREENSHOTS</p>
          <h2>工作台界面与现场记录</h2>
          <ImageGallery images={screenshots} alt={item.title} />
        </section>
      )}

      <section className="detail-section detail-columns">
        <div>
          <p className="eyebrow">ROLE</p>
          <h2>我的核心职责</h2>
          {item.responsibilities ? (
            <ul>
              {item.responsibilities.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          ) : (
            <p>负责业务痛点拆解、系统架构设计与工具链落地执行。</p>
          )}
        </div>
        <div>
          <p className="eyebrow">TECH STACK</p>
          <h2>核心工具与技术栈</h2>
          <div className="skill-tags">
            {item.tools.map((tool) => (
              <span key={tool} className={`tech-chip${isWorkflow ? " tech-chip--system" : " tech-chip--accent"}`}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      {!isWorkflow && (
        <section className="detail-section">
          <p className="eyebrow">OUTPUT</p>
          <h2>最终成果</h2>
          <ul>
            {item.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        </section>
      )}

      <Link className="back-link" href="/cases/">← 返回 AI 工作流与案例列表</Link>
    </article>
  );
}
