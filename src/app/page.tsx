import Link from "next/link";
import { HoverVideoMedia } from "@/components/HoverVideoMedia";
import { ProjectOutline } from "@/components/ProjectOutline";
import { cases } from "@/data/cases";
import { works } from "@/data/works";
import { assetUrl } from "@/lib/assets";
import { hasLocalAsset, localWork } from "@/lib/local-media";
import styles from "./home.module.css";

const telemetryMetrics = [
  { value: "6–10×", title: "全本地混剪流水线提效", sub: "1–2h → 10–20min · Ollama + FFmpeg", tone: "system" },
  { value: "~50%", title: "口播 Agent + Skill 提效", sub: "自动初版 75–80 分 · 规范化出片", tone: "system" },
  { value: "1–2 家", title: "企业新媒体 AI 落地支持", sub: "协助 FDE 团队衔接中台与一线培训", tone: "system" },
  { value: "10 年+", title: "商业视觉与 30W 粉 IP 实战", sub: "拍摄剪辑 · 包装调色 · 直播间搭建", tone: "accent" }
] as const;

const capabilities = [
  { title: "本地混剪自动化产线", role: "Python · Ollama · 三路向量检索 · FFmpeg", href: "/cases/content-production-workflow/" },
  { title: "口播 Agent & Skill 编排", role: "视觉模板封装 · 自动初版 · 人工终审", href: "/cases/media-operations-center/" },
  { title: "企业新媒体 AI 落地", role: "业务侧架构适配 · 合规质检 · 一线培训", href: "/cases/content-review-workflow/" },
  { title: "商业视觉与现场制作", role: "商业短片 · 包装调色 · IP 孵化 · 直播间", href: "/works/" }
];

const featuredSlugs = ["commercial-video-01", "motion-packaging-01", "visual-photography-01"];

export default function Home() {
  const hero = "/assets/home/hero.webp";
  const hasPhoto = hasLocalAsset(hero);
  const aiCases = cases.filter((item) => item.category === "AI 工作流");
  const flagship = aiCases[0];
  const secondaryAiCases = aiCases.slice(1, 3);
  const featuredWorks = featuredSlugs
    .map((slug) => works.find((work) => work.slug === slug))
    .filter((work): work is (typeof works)[number] => Boolean(work))
    .map(localWork);

  return (
    <div className={styles.home}>
      <section className={`hero ${styles.hero}`} aria-labelledby="portfolio-title">
        <img
          src={assetUrl(hasPhoto ? hero : "/design/film-study.webp")}
          alt={hasPhoto ? "摄影师手持相机站在山脊上，远处是层叠的群山" : "侧光照在卷起的琥珀色胶片上，封面插画"}
          width={hasPhoto ? 1536 : 1400}
          height={hasPhoto ? 1024 : 980}
          fetchPriority="high"
        />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow">AI WORKFLOW BUILDER · VISUAL CREATOR</p>
          <h1 id="portfolio-title">Ralph <em>Studio</em></h1>
          <p className="hero-skills">AI 工作流架构搭建 · 商业视觉内容创作</p>
          <p className="hero-copy">
            10 年+ 商业视觉制作与企业级 AI 内容工作流自研落地经验。兼具镜头审美与工程化思维，用本地大模型、向量检索、Agent/Skill 与 FFmpeg，搭建可复用的端到端视频生产线。
          </p>
          <div className="button-row">
            <Link className="button button--primary" href="/cases/">看 AI 工作流案例</Link>
            <Link className="button" href="/works/">看影像作品</Link>
          </div>
        </div>
        <a className={`scroll-cue ${styles.scrollLink}`} href="#metrics">核心成果与系统 <span aria-hidden="true" /></a>
      </section>

      <section id="metrics" className={styles.metricsBand} aria-label="关键落地指标">
        <div className={styles.metricsGrid}>
          {telemetryMetrics.map((metric) => (
            <div key={metric.title} className={styles.metricItem} data-tone={metric.tone}>
              <span className={styles.metricValue}>{metric.value}</span>
              <span className={styles.metricTitle}>{metric.title}</span>
              <span className={styles.metricSub}>{metric.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="ai-systems" className={styles.systemsSection} aria-labelledby="systems-title">
        <header className={styles.sectionHeading}>
          <div className={styles.sectionHeadingGroup}>
            <p className="eyebrow">AI WORKFLOW ARCHITECTURE</p>
            <h2 id="systems-title">核心 AI 工作流与落地案例</h2>
          </div>
          <Link className="text-link" href="/cases/">查看全部案例 <b aria-hidden="true">↗</b></Link>
        </header>

        {flagship && (
          <Link href={`/cases/${flagship.slug}/`} className={styles.flagshipCard}>
            <div className={styles.flagshipTop}>
              <div>
                <span className={styles.flagshipTag}>FLAGSHIP PIPELINE · 01</span>
                <h3>{flagship.title}</h3>
                <p className={styles.flagshipSummary}>{flagship.summary}</p>
              </div>
              {flagship.metrics && (
                <div className={styles.flagshipMetrics}>
                  {flagship.metrics.map((m) => (
                    <div key={m.label} className={styles.flagshipMetricBox}>
                      <strong>{m.value}</strong>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {flagship.architecture && (
              <ol className={styles.pipelineStrip} aria-label="自动化混剪流水线节点">
                {flagship.architecture.map((node, idx) => (
                  <li key={node.title} className={styles.pipelineNode}>
                    <span className={styles.pipelineNodeStep}>STAGE {String(idx + 1).padStart(2, "0")}</span>
                    <span className={styles.pipelineNodeTitle}>{node.title}</span>
                    <span className={styles.pipelineNodeNote}>{node.note}</span>
                  </li>
                ))}
              </ol>
            )}

            <div className={styles.flagshipFooter}>
              <div className={styles.chipRow}>
                {flagship.tools.map((tool) => (
                  <span key={tool} className="tech-chip tech-chip--system">{tool}</span>
                ))}
              </div>
              <span className="text-link">查看系统架构与工作台记录 <b aria-hidden="true">↗</b></span>
            </div>
          </Link>
        )}

        <div className={styles.secondarySystems}>
          {secondaryAiCases.map((item, idx) => (
            <Link key={item.id} href={`/cases/${item.slug}/`} className={styles.systemSubCard}>
              <div>
                <span className={styles.flagshipTag}>SYSTEM RECORD · {String(idx + 2).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.metrics && (
                  <div className="case-card__metrics">
                    {item.metrics.slice(0, 2).map((m) => (
                      <span key={m.label} className="case-card__metric">
                        <strong>{m.value}</strong> {m.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className={styles.systemSubMeta}>
                <div className={styles.chipRow}>
                  {item.tools.slice(0, 3).map((tool) => (
                    <span key={tool} className="tech-chip">{tool}</span>
                  ))}
                </div>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="selected-work" className={styles.workSection} aria-labelledby="selected-title">
        <header className={styles.sectionHeading}>
          <div className={styles.sectionHeadingGroup}>
            <p className="eyebrow">VISUAL CRAFT · SELECTED WORKS</p>
            <h2 id="selected-title">商业影像与视觉作品</h2>
          </div>
          <Link className="text-link" href="/works/">浏览全部作品 <b aria-hidden="true">↗</b></Link>
        </header>
        <div className={styles.films}>
          {featuredWorks.map((work, index) => {
            const hasCover = work.cover && !work.cover.startsWith("/assets/generated/video-");
            return (
              <article key={work.id} className={styles.film}>
                <Link href={`/works/${work.slug}/`} aria-label={work.title}>
                  {hasCover ? (
                    <HoverVideoMedia
                      className={styles.frame}
                      cover={work.cover}
                      alt={work.title}
                      previewVideo={work.previewVideo}
                      priority={index === 0}
                      badgeText={work.previewVideo ? `VIDEO · ${work.duration.replace("作品节选", "").trim() || "PREVIEW"}` : `${work.gallery.length}P`}
                    />
                  ) : (
                    <div className={styles.frame}>
                      <ProjectOutline label="制作环节" steps={work.responsibilities} />
                    </div>
                  )}
                  <div className={styles.caption}>
                    <div>
                      <p className="eyebrow">{work.category}</p>
                      <h3>{work.title}</h3>
                      <p className={styles.roles}>{work.responsibilities.join(" · ")}</p>
                    </div>
                    <span className={styles.arrow} aria-hidden="true">↗</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section id="capabilities" className={styles.practice} aria-labelledby="capabilities-title">
        <h2 id="capabilities-title">CAPABILITIES</h2>
        <div className={styles.disciplines}>
          {capabilities.map((item) => (
            <Link key={item.href} href={item.href}>
              <h3>{item.title} <span aria-hidden="true">↗</span></h3>
              <p>{item.role}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.contactLead}>
          <p className="eyebrow">COLLABORATION &amp; OPPORTUNITIES</p>
          <h2>交流 AI 工作流搭建或视觉合作</h2>
          <p>支持商业视觉项目制作、企业级 AI 内容工作流自研搭建，以及新媒体团队 AI 落地赋能。</p>
        </div>
        <div className="portfolio-actions">
          <Link className="button button--primary" href="/contact/">联系 Ralph</Link>
          <Link className="text-link" href="/about/">查看技能矩阵 <b aria-hidden="true">↗</b></Link>
          <Link className="button button--quiet" href="/timeline/">简历档案（密码）</Link>
        </div>
      </section>
    </div>
  );
}
