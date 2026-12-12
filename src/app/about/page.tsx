import Link from "next/link";
import { SubpageHero } from "@/components/SubpageHero";

export const metadata = { title: "关于" };

const aiSkills = [
  "Ollama (Qwen 4B / 8B / 12B)",
  "Python 胶水脚本",
  "三路混合向量检索",
  "本地 TTS / ASR / OCR",
  "AI Agent & Skill 编排",
  "Coze / 豆包工作版",
  "FFmpeg 自动化渲染",
  "MCP & 外部 API 容灾",
  "Loop 自动质检循环",
  "企业新媒体 AI 培训落地"
];

const visualSkills = [
  "DaVinci Resolve",
  "Premiere Pro",
  "After Effects",
  "剪映",
  "Lightroom",
  "索尼 A / 尼康 Z 系列",
  "大疆无人机 / FPV",
  "多品类直播间机位与布光",
  "OBS / 抖音直播伴侣",
  "0 → 30W 粉 IP 孵化"
];

export default function AboutPage() {
  return (
    <>
      <SubpageHero
        eyebrow="ABOUT RALPH STUDIO"
        title="镜头审美与工程化思维的结合"
        description="10 年+ 商业视觉制作与企业级 AI 内容工作流自研落地复合背景，把重复性的影像生产流程沉淀为可复用的自动化系统。"
        image="/assets/generated/page-hero-about.webp"
        alt="暗色工作台上的相机、照片与创作设备"
      />
      <section className="about page--after-hero">
        <div className="about-grid">
          <div className="about-copy">
            <p className="about-copy__lead">
              我从商业摄影、摄像与后期剪辑出发，深耕一线内容制作 10 余年；近阶段专注于将本地大模型、向量检索、AI Agent/Skill 与 FFmpeg 串联为企业级可落地的视频自动化生产线。
            </p>
            <p>
              相比单纯写代码或单纯做后期，我的核心优势在于同时理解“好画面、好节奏的标准”与“工程自动化的边界”——能把剪辑逻辑、字幕动效与素材筛选拆解为可执行的规则和 Skill，在提效 50% 至 6–10 倍的同时守住商业视觉质量底线。
            </p>
            <p>
              除了自研产线，我也具备协助前哨部署工程（FDE）团队推进企业新媒体 AI 落地的实战经验：打通业务场景与企业 AI 中台，并面向一线非技术内容员工开展实操培训，让工具真正变成日常稳定产能。
            </p>
            <p className="about-copy__statement">
              公开页面仅展示能力结构、脱敏工作流与作品案例；完整个人履历与 A4 简历 PDF 位于受密码保护的档案页。
            </p>
            <div className="portfolio-actions">
              <Link className="button button--primary" href="/cases/">查看 AI 工作流案例</Link>
              <Link className="text-link" href="/timeline/">查看完整履历与简历 PDF（需密码） <b aria-hidden="true">↗</b></Link>
            </div>
          </div>
        </div>

        <div className="skill-matrix">
          <section className="skill-panel skill-panel--system" aria-labelledby="ai-stack-heading">
            <p className="eyebrow">AI WORKFLOW &amp; ENGINEERING</p>
            <h2 id="ai-stack-heading">AI 工作流与工程能力</h2>
            <p>
              面向企业真实内容生产场景，构建可离线运行、带自动质检闭环与外部容灾的端到端视频自动化产线，并落地一线团队赋能。
            </p>
            <div className="skill-tags">
              {aiSkills.map((skill) => (
                <span key={skill} className="tech-chip tech-chip--system">{skill}</span>
              ))}
            </div>
          </section>

          <section className="skill-panel skill-panel--visual" aria-labelledby="visual-stack-heading">
            <p className="eyebrow">COMMERCIAL VISUAL CRAFT</p>
            <h2 id="visual-stack-heading">商业视觉与现场执行</h2>
            <p>
              涵盖商业宣传片、获客短视频、后期包装调色、垂直 IP 从 0 到 30W 粉孵化、多品类直播间搭建及复杂户外实拍抗压交付。
            </p>
            <div className="skill-tags">
              {visualSkills.map((skill) => (
                <span key={skill} className="tech-chip tech-chip--accent">{skill}</span>
              ))}
            </div>
          </section>
        </div>

        <div className="about-points">
          <div>
            <p className="eyebrow">01 · PIPELINE</p>
            <h2>端到端产线自研</h2>
            <p>从脚本拆解、本地模型分级调度、三路向量检索到 FFmpeg 自动渲染，跑通 6–10× 提效的本地混剪闭环。</p>
          </div>
          <div>
            <p className="eyebrow">02 · ENABLEMENT</p>
            <h2>企业 AI 落地赋能</h2>
            <p>协助 FDE 团队衔接企业新媒体业务与 AI 中台，沉淀标准 Skill 与工作台方法论并完成一线实操培训。</p>
          </div>
          <div>
            <p className="eyebrow">03 · EXECUTION</p>
            <h2>十年视觉与户外执行力</h2>
            <p>兼具商业影调审美与强现场抗压能力（硬件排障、航拍外景、多品类直播间与长距离户外实拍经验）。</p>
          </div>
        </div>
      </section>
    </>
  );
}
