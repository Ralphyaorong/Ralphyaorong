export type CaseCategory = "AI 工作流" | "内容 IP" | "直播间搭建";

export type CaseMetric = {
  value: string;
  label: string;
};

export type CaseArchNode = {
  title: string;
  note: string;
};

export type Case = {
  id: string;
  slug: string;
  title: string;
  shortTitle?: string;
  category: CaseCategory;
  summary: string;
  problem: string;
  input?: string;
  process: string[];
  results: string[];
  responsibilities?: string[];
  scenarios?: string;
  tools: string[];
  metrics?: CaseMetric[];
  architecture?: CaseArchNode[];
  cover: string;
  flowchart?: string;
  screenshots: string[];
  featured: boolean;
  needsReview: boolean;
};

const workflow = (group: string, number: number) => `/assets/cases/ai-workflow/${group}-${number}.png`;
const ip = (number: number) => `/assets/cases/ip-projects/project-${String(number).padStart(2, "0")}.webp`;
const live = (number: number) => `/assets/cases/livestream/scene-${String(number).padStart(2, "0")}.webp`;

export const cases: Case[] = [
  {
    id: "case-01",
    slug: "content-production-workflow",
    title: "全本地自动化混剪流水线",
    shortTitle: "全本地自动化混剪流水线",
    category: "AI 工作流",
    summary: "用 Python 胶水代码串联脚本拆解、本地多尺寸大模型协同、三路混合向量检索素材库、规则引擎与 FFmpeg 自动渲染，配套可视化状态工作台与 Loop 自动质检循环，将单条商业混剪耗时压缩 6–10 倍。",
    problem: "高频商业获客视频依赖人工筛选素材、反复配音对轨与粗剪，单条耗时 1–2 小时且质量波动大；同时企业素材涉及隐私与成本，需要优先全本地离线运行并具备外部容灾能力。",
    input: "脚本文案 / 原始业务素材库 / 镜头语义标签与历史评分数据。",
    process: [
      "脚本自动拆解与内容分析：由 Ollama 本地调度 Qwen 4B / 8B / 12B 分级完成意图拆解与结构化分镜",
      "本地 TTS 配音与三路混合向量检索：按语义、标签与质量评分三路加权，精准匹配自有素材库镜头",
      "剪辑规则引擎与 FFmpeg 自动渲染：自动执行静音裁剪、字幕精准定位、动效节奏与成片封装",
      "Loop 自动质检与容灾机制：内置质量闭环校验与独立返修链路，并开放外部 API / MCP 作为降级容灾备份"
    ],
    results: [
      "单条混剪制作耗时从 1–2 小时压缩至 10–20 分钟（含人工终审）",
      "端到端生产效率提升 6–10 倍，形成可复制的本地化视频产线",
      "配备可视化工作台实时监控任务状态，保留人工终审与独立返修入口"
    ],
    responsibilities: [
      "端到端工作流架构设计",
      "Python 胶水脚本与规则引擎开发",
      "Ollama 多尺寸模型协同与向量素材库搭建",
      "可视化工作台与 FFmpeg 自动化渲染落地"
    ],
    scenarios: "企业新媒体高频获客视频、信息流投放素材及大规模商业混剪的本地化批量生产。",
    tools: ["Python", "Ollama (Qwen 4B/8B/12B)", "本地 TTS / ASR", "三路混合向量检索", "FFmpeg", "MCP / API 容灾"],
    metrics: [
      { value: "6–10×", label: "端到端生产效率提升" },
      { value: "10–20 min", label: "单条含终审耗时（原 1–2h）" },
      { value: "Qwen 4B/8B/12B", label: "本地多尺寸模型分级调度" }
    ],
    architecture: [
      { title: "脚本拆解 & 分析", note: "Ollama 分级调度 Qwen 4B/8B/12B" },
      { title: "本地 TTS & 向量检索", note: "语义 + 标签 + 评分三路混合召回" },
      { title: "规则引擎 & FFmpeg", note: "字幕定位 / 动效 / 静音裁剪自动渲染" },
      { title: "Loop 质检 & 容灾", note: "自动复检、独立返修与 MCP/API 降级" }
    ],
    cover: workflow("content-production", 1),
    flowchart: workflow("content-production", 1),
    screenshots: [workflow("content-production", 2), workflow("content-production", 3)],
    featured: true,
    needsReview: false
  },
  {
    id: "case-02",
    slug: "media-operations-center",
    title: "口播视频自动化工作流（Agent + Skill）",
    shortTitle: "口播视频 Agent + Skill 编排",
    category: "AI 工作流",
    summary: "基于桌面 AI Agent 与自定义 Skill 编排，将商业视觉模板、动效规范、音频处理与色彩标准封装为可调用能力模块，配合自动素材补充输出高完成度初版成片。",
    problem: "商业口播类视频虽然结构规律强，但每条仍需重复套用视觉规范、字效包装、音频降噪与调色，消耗剪辑师大量机械操作时间。",
    input: "原始口播拍摄素材、品牌视觉规范模板与脚本重点标记。",
    process: [
      "将视觉模板、字幕动效规范、音频处理与色彩基准抽象封装为标准 Skill",
      "通过桌面 AI Agent（结合 Coze / 豆包工作版）按任务意图自动编排调用链",
      "结合内容语义自动补充空镜与视觉提示素材，生成完整初版成片",
      "交付人工终审与局部微调后直接发布，兼顾效率与商业审美底线"
    ],
    results: [
      "自动化输出初版成片质量稳定达到 75–80 分（人工精修基线 90–95 分）",
      "单条口播视频整体制作效率提升约 50%",
      "团队视觉规范沉淀为可复用 Skill，降低新人上手与风格偏差成本"
    ],
    responsibilities: [
      "业务痛点拆解与视觉规范标准化",
      "自定义 Skill 封装与 Agent 编排",
      "音画质效基线测试与工作台操作梳理"
    ],
    scenarios: "金融/商业知识口播、品牌高管/IP 固定栏目及多平台系列短视频标准化出片。",
    tools: ["桌面 AI Agent", "Coze / 豆包工作版", "自定义 Skill", "视觉模板与音色规范"],
    metrics: [
      { value: "~50%", label: "口播制作效率提升" },
      { value: "75–80 分", label: "自动初版质量（精修基线 90–95）" },
      { value: "Skill 化", label: "模板/动效/音色标准沉淀" }
    ],
    architecture: [
      { title: "口播素材输入", note: "语音转写与重点句段识别" },
      { title: "Agent 任务编排", note: "桌面 Agent + Coze / 豆包工作版" },
      { title: "Skill 规范调用", note: "视觉模板 / 动效 / 音频 / 色彩封装" },
      { title: "初版成片 & 终审", note: "75–80 分自动出片，人工快速定稿" }
    ],
    cover: workflow("media-operations", 1),
    flowchart: workflow("media-operations", 1),
    screenshots: [workflow("media-operations", 2), workflow("media-operations", 3)],
    featured: true,
    needsReview: false
  },
  {
    id: "case-03",
    slug: "content-review-workflow",
    title: "企业新媒体 AI 落地与发布前质检体系",
    shortTitle: "企业新媒体 AI 落地与合规质检",
    category: "AI 工作流",
    summary: "协助前哨部署工程（FDE）团队推进 1–2 家企业新媒体部门的 AI 落地：负责业务侧工作流架构适配、中台衔接、发布前合规质检节点设计，并面向一线员工开展实操赋能培训。",
    problem: "企业引入 AI 工具时常面临“技术中台与新媒体业务脱节”“一线非技术员工不会用、不敢用”“发布前合规审查易遗漏”三大落地瓶颈。",
    input: "企业新媒体业务 SOP、中台接口能力、待发布内容及合规审查规则。",
    process: [
      "深入新媒体业务现场拆解真实生产瓶颈，构建可贴合日常节奏的 AI 工作流架构",
      "配合工程团队打通业务侧场景与企业 AI 中台接口，减少跨部门沟通损耗",
      "建立发布前预设检查与合规审查节点，自动标记风险项并保留人工复核空间",
      "面向一线内容运营与剪辑员工开展手把手实操培训（工作流搭建 / Skill 调用 / 工作台日常使用）"
    ],
    results: [
      "推动 1–2 家企业新媒体部门跑通从业务需求到 AI 中台落地的完整闭环",
      "建立可复核的发布前内容质检机制，平衡出片效率与合规风险",
      "帮助非技术内容团队真正将 AI 工具转化为日常稳定生产力"
    ],
    responsibilities: [
      "新媒体业务侧 AI 架构构造与场景适配",
      "协助 FDE 团队衔接业务需求与企业 AI 中台",
      "发布前内容审查流程设计",
      "企业一线员工 AI 工作流实战培训与辅导"
    ],
    scenarios: "企业新媒体部门 AI 转型落地、中台能力业务化适配、发布前合规检查与团队赋能培训。",
    tools: ["业务侧 AI 架构设计", "企业 AI 中台衔接", "Skill & 工作台方法论", "发布前合规质检流"],
    metrics: [
      { value: "1–2 家", label: "企业新媒体 AI 落地支持" },
      { value: "FDE 协同", label: "业务侧架构与中台衔接" },
      { value: "一线赋能", label: "非技术内容团队实操培训" }
    ],
    architecture: [
      { title: "业务场景诊断", note: "拆解新媒体日常产能与合规痛点" },
      { title: "中台架构适配", note: "协同 FDE 团队打通业务与 AI 中台" },
      { title: "合规质检节点", note: "预设规则检查 + 人工复核留痕" },
      { title: "一线团队赋能", note: "工作流 / Skill / 工作台实操培训" }
    ],
    cover: workflow("content-compliance", 1),
    flowchart: workflow("content-compliance", 1),
    screenshots: [workflow("content-compliance", 2), workflow("content-compliance", 3)],
    featured: true,
    needsReview: false
  },
  {
    id: "case-04",
    slug: "content-ip-project-01",
    title: "垂直领域个人 IP 孵化与视觉体系（0 → 30W 粉）",
    shortTitle: "垂直领域 IP 孵化（0→30W 粉）",
    category: "内容 IP",
    summary: "从 0 到 1 参与垂直垂类个人 IP 的内容定位、影像风格定调、现场摄制与持续更新交付，完成从冷启动到 30 万粉丝体量的完整增长实践。",
    problem: "垂直领域个人 IP 需要兼顾强辨识度的视觉质感与长期可持续的拍摄剪辑节奏，才能在算法竞争中建立稳定心智。",
    process: [
      "结合垂类受众特征确立人物表达与视觉影调基准",
      "建立标准化现场拍摄与外景执行流程，保障高频更新稳定交付",
      "通过数据反馈持续优化选题开场、镜头语言与剪辑节奏",
      "沉淀可复用的内容模板，支撑账号从 0 增长至 30W 粉丝"
    ],
    results: [
      "实现垂直领域个人 IP 从 0 到 30W 粉丝的完整孵化落地",
      "沉淀了一套兼顾镜头审美与高效交付的短视频内容方法论"
    ],
    responsibilities: ["IP 视觉风格定位", "现场拍摄与剪辑交付", "持续迭代与内容模板沉淀"],
    tools: ["索尼 A / 尼康 Z 系列", "DaVinci Resolve", "Premiere Pro", "剪映"],
    metrics: [
      { value: "0 → 30W", label: "垂直 IP 粉丝孵化增长" },
      { value: "端到端", label: "策划、拍摄、剪辑闭环交付" }
    ],
    cover: ip(1),
    screenshots: [ip(1), ip(2)],
    featured: false,
    needsReview: false
  },
  {
    id: "case-05",
    slug: "livestream-scene-01",
    title: "多品类直播间搭建与现场调试",
    shortTitle: "多品类直播间搭建与调试",
    category: "直播间搭建",
    summary: "覆盖户外、食品、日用、大健康等多品类的直播间基础搭建案例，负责机位规划、灯光布光、收音推流调试与中控操作培训。",
    problem: "不同品类直播间受限于场地空间与预算，需要在有限条件下快速实现主体清晰、光影有层次且长时间稳定不掉帧的开播状态。",
    process: [
      "评估场地空间结构，规划主机位、特写机位与走位动线",
      "完成主光、轮廓光与环境光比例调试，匹配品类质感",
      "配置音频采集、OBS / 直播伴侣推流参数并完成压测",
      "输出可复用的机位灯光标准并对中控运营人员进行现场培训"
    ],
    results: [
      "形成跨品类可快速复用的直播间搭建与布光调试方案",
      "保障多场次稳定开播，并完成中控团队日常操作交接"
    ],
    responsibilities: ["机位规划", "灯光与画面调试", "推流测试与中控培训"],
    tools: ["多机位布光体系", "OBS Studio", "抖音直播伴侣"],
    metrics: [
      { value: "4+ 品类", label: "户外 / 食品 / 日用 / 大健康" },
      { value: "全流程", label: "搭建、调试与中控培训" }
    ],
    cover: live(1),
    screenshots: [live(1), live(2), live(3), live(4)],
    featured: false,
    needsReview: false
  }
];
