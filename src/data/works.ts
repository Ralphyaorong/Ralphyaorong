import { videoPreviews } from "@/data/video-previews";

export type WorkCategory = "视频制作" | "视频包装" | "摄影作品" | "直播间搭建";

export type Work = {
  id: string;
  slug: string;
  title: string;
  category: WorkCategory;
  summary: string;
  responsibilities: string[];
  tools: string[];
  cover: string;
  previewVideo?: string;
  /**
   * Optional full-length external video URL (e.g. domestic OSS / CDN or Cloudflare R2 MP4).
   * When provided, the detail page plays the full video while cards keep using lightweight previewVideo.
   */
  externalVideoUrl?: string;
  gallery: string[];
  duration: string;
  featured: boolean;
  needsReview: boolean;
};

const photo = (number: number) => `/assets/works/photography/photo-${String(number).padStart(2, "0")}.webp`;
const live = (number: number) => `/assets/works/livestream/scene-${String(number).padStart(2, "0")}.webp`;

export const works: Work[] = [
  {
    id: "work-01",
    slug: "commercial-video-01",
    title: "商业传播与品牌短片制作",
    category: "视频制作",
    summary: "面向商业传播与市场投放场景的影像制作项目，兼顾现场镜头调度、素材组织与成片剪辑节奏。",
    responsibilities: ["拍摄执行", "素材整理", "剪辑与调色"],
    tools: ["索尼 A / 尼康 Z", "DaVinci Resolve", "Premiere Pro"],
    cover: videoPreviews["video-production-01"]?.poster ?? "/assets/generated/video-production-01.svg",
    previewVideo: videoPreviews["video-production-01"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-production-01"]?.previewDurationLabel ?? "作品节选",
    featured: true,
    needsReview: false
  },
  {
    id: "work-02",
    slug: "social-video-02",
    title: "新媒体获客与信息流短视频",
    category: "视频制作",
    summary: "围绕新媒体传播与获客转化需求打造的短视频内容，注重前 3 秒钩子、人物表达与多平台比例适配。",
    responsibilities: ["镜头剪辑", "节奏编排", "多平台比例输出"],
    tools: ["Premiere Pro", "剪映", "After Effects"],
    cover: videoPreviews["video-production-02"]?.poster ?? "/assets/generated/video-production-02.svg",
    previewVideo: videoPreviews["video-production-02"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-production-02"]?.previewDurationLabel ?? "作品节选",
    featured: true,
    needsReview: false
  },
  {
    id: "work-03",
    slug: "motion-packaging-01",
    title: "动态视觉与节奏包装设计",
    category: "视频包装",
    summary: "以后期包装与信息层级表达为核心的动态影像项目，重点处理字幕动效、转场节奏与声画同步。",
    responsibilities: ["剪辑节奏", "动态字幕包装", "音效与画面配合"],
    tools: ["After Effects", "Premiere Pro", "DaVinci Resolve"],
    cover: videoPreviews["video-packaging-01"]?.poster ?? "/assets/generated/video-packaging-01.svg",
    previewVideo: videoPreviews["video-packaging-01"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-packaging-01"]?.previewDurationLabel ?? "作品节选",
    featured: true,
    needsReview: false
  },
  {
    id: "work-04",
    slug: "motion-packaging-02",
    title: "品牌视觉规范与后期包装",
    category: "视频包装",
    summary: "围绕品牌视觉识别体系完成的后期包装项目，强调文字可读性、统一动效规范与多版本交付管理。",
    responsibilities: ["视觉规范落地", "字幕与图形包装", "多版本交付"],
    tools: ["After Effects", "Premiere Pro"],
    cover: videoPreviews["video-packaging-02"]?.poster ?? "/assets/generated/video-packaging-02.svg",
    previewVideo: videoPreviews["video-packaging-02"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-packaging-02"]?.previewDurationLabel ?? "作品节选",
    featured: false,
    needsReview: false
  },
  {
    id: "work-08",
    slug: "activity-video-03",
    title: "文旅与商业活动现场纪实",
    category: "视频制作",
    summary: "面向大型活动与文旅现场的动态影像记录，侧重抓拍反应、多机位素材整理与快速成片交付。",
    responsibilities: ["现场拍摄", "多机位素材整理", "剪辑与调色"],
    tools: ["索尼 A / 尼康 Z", "大疆无人机", "DaVinci Resolve"],
    cover: videoPreviews["video-production-03"]?.poster ?? "/assets/generated/video-production-01.svg",
    previewVideo: videoPreviews["video-production-03"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-production-03"]?.previewDurationLabel ?? "作品节选",
    featured: false,
    needsReview: false
  },
  {
    id: "work-09",
    slug: "person-content-04",
    title: "户外实景与航拍影像制作",
    category: "视频制作",
    summary: "融合地面镜头与航拍视角的户外专题影像制作，体现复杂外景环境下的镜头控制与色彩统一。",
    responsibilities: ["外景拍摄", "航拍调度", "剪辑与色彩管理"],
    tools: ["大疆无人机 / FPV", "索尼 A 系列", "DaVinci Resolve"],
    cover: videoPreviews["video-production-04"]?.poster ?? "/assets/generated/video-production-02.svg",
    previewVideo: videoPreviews["video-production-04"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-production-04"]?.previewDurationLabel ?? "作品节选",
    featured: false,
    needsReview: false
  },
  {
    id: "work-10",
    slug: "space-scene-video-05",
    title: "大型工程与宏大空间影像",
    category: "视频制作",
    summary: "围绕大型建筑、工程与自然地理空间展开的影像记录，突出大场景构图、景别递进与电影感影调。",
    responsibilities: ["空间镜头设计", "现场执行", "电影感调色"],
    tools: ["大疆无人机", "索尼 A 系列", "DaVinci Resolve"],
    cover: videoPreviews["video-production-05"]?.poster ?? "/assets/generated/video-production-01.svg",
    previewVideo: videoPreviews["video-production-05"]?.previewVideo,
    gallery: [],
    duration: videoPreviews["video-production-05"]?.previewDurationLabel ?? "作品节选",
    featured: false,
    needsReview: false
  },
  {
    id: "work-05",
    slug: "visual-photography-01",
    title: "空间、人物与静物商业摄影",
    category: "摄影作品",
    summary: "精选自商业空间、人物纪实与静物质感拍摄的静态影像合集，呈现光影控制与低饱和影调审美。",
    responsibilities: ["静态商业拍摄", "构图与布光", "后期色彩整理"],
    tools: ["索尼 A / 尼康 Z", "Lightroom"],
    cover: photo(2),
    gallery: [photo(2), photo(3), photo(4), photo(5), photo(6), photo(7)],
    duration: "6 张精选图片",
    featured: true,
    needsReview: false
  },
  {
    id: "work-06",
    slug: "visual-photography-02",
    title: "餐饮、质感与细节摄影",
    category: "摄影作品",
    summary: "围绕酒店餐饮菜品、器物质感与光影细节进行的静态商业视觉记录。",
    responsibilities: ["静物布光", "微距与构图", "色彩后期"],
    tools: ["索尼 A / 尼康 Z", "Lightroom"],
    cover: photo(1),
    gallery: [photo(1), photo(14)],
    duration: "2 张精选图片",
    featured: false,
    needsReview: false
  },
  {
    id: "work-07",
    slug: "livestream-setup-01",
    title: "多品类直播间机位与布光实拍",
    category: "直播间搭建",
    summary: "涵盖主机位、灯光布景、收音与推流画面调试的实拍记录，兼顾画面质感与长时稳定开播。",
    responsibilities: ["机位规划", "灯光调试", "推流测试与中控培训"],
    tools: ["多机位布光", "OBS", "抖音直播伴侣"],
    cover: live(1),
    gallery: [live(1), live(2), live(3), live(4)],
    duration: "4 张现场图片",
    featured: true,
    needsReview: false
  }
];

export const workCategories: Array<"全部" | WorkCategory> = ["全部", "视频制作", "视频包装", "摄影作品", "直播间搭建"];
