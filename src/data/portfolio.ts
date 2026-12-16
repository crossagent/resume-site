export interface NavLink {
  label: string;
  mobileIndex: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface CapabilityItem {
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  accentSubtitle?: boolean;
  description: string;
  pills: string[];
}

export interface CaseStudy {
  id: string;
  tag: string;
  metric: string;
  accentMetric?: boolean;
  title: string;
  summary: string;
  orgRole: string;
  pain: string;
  architecture: string;
  delivery: string;
}

export interface LabExperiment {
  tag: string;
  status: string;
  isLive?: boolean;
  title: string;
  description: string;
  footerLabel: string;
}

export interface PhilosophyStep {
  index: string;
  accentIndex?: boolean;
  title: string;
  description: string;
}

export interface PedigreeItem {
  company: string;
  period: string;
}

export interface CareerEntry {
  role: string;
  period: string;
  summary: string;
}

export const siteMeta = {
  title: '周笑宇 — 独立产品与系统架构工作室',
  description:
    '周笑宇 — 独立产品构建者与资深技术策划负责人。历经腾讯、字节跳动、沐瞳与无端一线商业项目，专注游戏工业级系统架构、研发工具链与生产级 AI Agent 工程。',
  name: '周笑宇',
  englishName: 'ZHOU XIAOYU',
  eyebrow: 'SHANGHAI · INDEPENDENT PRODUCT & SYSTEMS PRACTICE',
  email: '150273112@qq.com',
  location: '上海 · UTC+8',
  education: '江苏大学 ｜ 计算机科学与技术 ｜ 工学学士',
  techStack:
    'Python · C# · Lua · C/C++（底层基础）· SQL · Git / SVN 管线 · Unity Editor 扩展 · AI Agent（Diff 审核 / 知识库检索 / 写案辅助）',
  printSubtitle: '独立产品与系统架构实践｜技术策划负责人 · AI Agent 与研发效能',
  printMeta: '上海 ｜ 150273112@qq.com ｜ 江苏大学 · 计算机科学与技术（工学学士）',
};

export const navLinks: NavLink[] = [
  { label: '能力矩阵', mobileIndex: '01', href: '#capabilities' },
  { label: '精选案例', mobileIndex: '02', href: '#works' },
  { label: '自研实验', mobileIndex: '03', href: '#lab' },
  { label: '方法论', mobileIndex: '04', href: '#philosophy' },
  { label: '过往履历', mobileIndex: '05', href: '#track-record' },
];

export const heroStats: HeroStat[] = [
  { value: '160+', label: '研发成员 AI 工具落地' },
  { value: '9,000+', label: '生产级 Agent 运行' },
  { value: '280万+', label: 'DAU 核心玩法交付' },
];

export const capabilities: CapabilityItem[] = [
  {
    index: '01',
    tag: 'AI SYSTEMS',
    title: 'AI Agent 与自动化工作流产品',
    subtitle: 'PRODUCTION-GRADE HARNESS',
    accentSubtitle: true,
    description:
      '面向多表联动、知识检索、文档生成与复杂审批等一线高频痛点，设计「AI 规划 + 规则校验 + 增量 Diff 审核 + 确定性落表」的安全闭环，已在 160+ 人研发团队稳定运行 9,000+ 次。',
    pills: ['多表 Diff 审核 Agent', '领域知识库 RAG', '自动化写案管线'],
  },
  {
    index: '02',
    tag: 'CORE SYSTEMS',
    title: '复杂交互系统与核心玩法架构',
    subtitle: 'GAMEPLAY & VISUAL EDITORS',
    description:
      '擅长从 0 到 1 搭建模块化、低耦合的底层规则框架、状态机（FSM）与可视化配置工具，打通「设计 → 工具验证 → 闭环」，曾交付 280 万 DAU 全球自走棋核心模式与提效 50%+ 的自研技能编辑器。',
    pills: ['规则与经济拓扑建模', '可视化编辑器', '3C 与战斗手感'],
  },
  {
    index: '03',
    tag: 'INFRA & PERF',
    title: '跨端性能治理与研发管线工程化',
    subtitle: 'PERFORMANCE GOVERNANCE',
    description:
      '横跨引擎、客户端与服务端协同制定性能预算与常态化测试 Case（画质分级、同屏实体、视距裁剪、网络同步），并搭建多语言本地化、资源分包加载与资产入版上架全链路。',
    pills: ['端/服性能预算', '多语言与分包管线', '资产入版治理'],
  },
];

export const selectedWorks: CaseStudy[] = [
  {
    id: 'c1',
    tag: 'CASE 01 · AI AGENT SUITE',
    metric: '9,000+ RUNS',
    accentMetric: true,
    title: '生产级游戏研发 AI Agent 工具套件',
    summary:
      '《失控进化》一线研发效能专项：面向 160+ 成员落地的改表 Diff 审核助手、项目知识库问答与策划案辅助工具。',
    orgRole: '杭州无端科技 · 技术策划',
    pain: '大型项目多表强耦合联动修改极易漏改或引发合表冲突，跨部门文档与表结构检索对齐成本极高。',
    architecture:
      '实现关联表动态识别、表结构/源数据秒级检索与增量 Diff 审核，确立「AI 规划 + 人工审核 + 确定性落表」工程范式保障正式区数据安全。',
    delivery:
      '改表助手月使用 3,000+，知识库问答月使用 2,000+；两款核心 Agent 正式区真实业务任务突破 5,000+ 次，全套工具累计运行 9,000+ 次。',
  },
  {
    id: 'c2',
    tag: 'CASE 02 · GLOBAL MODE ARCHITECTURE',
    metric: '280万+ DAU',
    title: 'MLBB Magic Chess 全球自走棋核心系统',
    summary:
      '总 DAU 3,000 万+ 全球现象级 MOBA 核心独立玩法模块：底层战斗规则、羁绊拓扑网络与跨国高频发版体系。',
    orgRole: '沐瞳科技 · 核心模式负责人',
    pain: '全球多语言高频版本迭代下，自走棋海量羁绊组合与局内经济曲线极易出现高并发竞技失衡与回归故障。',
    architecture:
      '主导整体玩法规划，搭建棋子战斗底层逻辑、英雄羁绊拓扑网络与局内经济数值模型，建立跨国发版逻辑回归测试与数据协同规范。',
    delivery:
      '推动 Magic Chess 模式达成日活跃用户（DAU）280 万+，成为产品最具黏性与留存贡献的核心模式之一。',
  },
  {
    id: 'c3',
    tag: 'CASE 03 · COMBAT ENGINE & EDITOR',
    metric: '提效 50%+ · TOP 7',
    accentMetric: true,
    title: '可视化策略技能编辑器与战斗底层框架',
    summary:
      '《花亦山心之月》从 0 到 1 战斗底层与自研可视化配置工具，彻底释放客户端程序生产力。',
    orgRole: '字节跳动 · 战斗组组长',
    pain: '高品质策略卡牌技能机制复杂，传统模式严重依赖程序硬编码，策划与程序来回联调周期漫长。',
    architecture:
      '从 0 到 1 架构模块化、低耦合技能管线与状态机（FSM），自研可视化技能配置与实时调试工具，推行「设计 → 工具验证 → 闭环」。',
    delivery:
      '单技能制作与调试周期缩短 50% 以上，带领 3 人战斗组助力产品最高进入 iOS 畅销榜第 7。',
  },
  {
    id: 'c4',
    tag: 'CASE 04 · PERFORMANCE & PIPELINE',
    metric: '端/服总接口',
    title: '大型多人项目性能治理与全球化发布管线',
    summary:
      '统筹客户端/服务端性能预算、多语言本地化工具链、资源分包与资产入版上架规范；早期亦交付《王牌NBA》iOS 免费榜第 1。',
    orgRole: '无端科技 & 腾讯互娱',
    pain: '多人高负载生存射击场景下，同屏实体与网络同步极易击穿帧率与带宽；海内外发版面临包体超标与多语言混乱。',
    architecture:
      '统筹对接引擎/客户端/服务端，制定画质分级、同屏实体管理、视距裁剪与常态化性能测试 Case；打通多语言文本提取与动态分包加载逻辑。',
    delivery:
      '有效压缩首包体积并保障高负载多人场景帧率与网络稳定，显著提升海内外发版效率。',
  },
];

export const labExperiments: LabExperiment[] = [
  {
    tag: 'EXP-01 · WEB ARCHITECTURE',
    status: '● LIVE',
    isLive: true,
    title: '独立工作室官网与全端静态架构（本站）',
    description:
      '基于 Astro 与 Tailwind CSS v4 构建的零冗余前端静态站点，全站资源本地化打包并针对桌面端与移动端分别优化排版与交互，通过 GitHub 与 Cloudflare Pages 实现全球边缘自动部署。',
    footerLabel: '全端自适应 · 静态边缘分发',
  },
  {
    tag: 'EXP-02 · AI WORKFLOW',
    status: '● IN PROGRESS',
    title: '自动化数据流与 Agent 工具箱',
    description:
      '将大型项目验证过的 AI Agent 规划、规则护栏与确定性校验管线沉淀为轻量化独立工具，持续开放新作品位。',
    footerLabel: '更多独立产品即将上线',
  },
];

export const philosophySteps: PhilosophyStep[] = [
  {
    index: '01 · 调度（AI）',
    accentIndex: true,
    title: '让 AI 承担探索与智能调度',
    description:
      '把跨表检索、上下文聚合、结构化草稿生成与多路径拆解交给大模型，极大压缩信息对齐与试错成本。',
  },
  {
    index: '02 · 流程（确定性工具）',
    title: '用确定性工程锁死稳定性',
    description:
      '拒绝“玄学黑盒”。通过强约束 Schema、规则护栏、可视化编辑器与增量 Diff 门禁，确保每一次输出都可追溯、可回滚。',
  },
  {
    index: '03 · 验收（人）',
    title: '由人把控品味与最终结果',
    description:
      '工具负责效率，人负责核心体验判断、性能底线与商业交付责任——这也是小型独立团队能打赢大工程的关键。',
  },
];

export const pedigree: PedigreeItem[] = [
  { company: '杭州无端科技', period: '2023 – 至今' },
  { company: '沐瞳科技', period: '2021 – 2023' },
  { company: '字节跳动', period: '2018 – 2021' },
  { company: '墨麟科技', period: '2016 – 2018' },
  { company: '腾讯互动娱乐', period: '2010 – 2016' },
  { company: '金山软件', period: '2007 – 2010' },
];

export const fullTimeline: CareerEntry[] = [
  {
    role: '杭州无端科技 ｜ 技术策划',
    period: '2023.02 - 至今',
    summary:
      '主导多语言本地化、资源下载分包与资产入版上架管线；担任端/服性能调优策划侧总接口人；主导策划改表助手、项目知识问答与写案辅助 AI 工具落地（服务 160+ 成员、累计执行 9,000+ 次）。',
  },
  {
    role: '沐瞳科技 ｜ 资深战斗策划 / 核心模式负责人',
    period: '2021.07 - 2023.01',
    summary:
      '负责 MLBB 自走棋模式（Magic Chess）版本规划、底层规则构建与海外高频版本长线迭代（模式 DAU 280 万+）。',
  },
  {
    role: '字节跳动 ｜ 战斗组组长',
    period: '2018.02 - 2021.06',
    summary:
      '带领 3 人战斗组负责《花亦山心之月》战斗底层框架与手感打磨；主导自研技能配置工具，推行「设计 → 工具验证 → 闭环」，助力产品进入 iOS 畅销榜第 7。',
  },
  {
    role: '墨麟科技 ｜ 游戏策划组长',
    period: '2016.05 - 2018.01',
    summary:
      '负责 MMOARPG《长城》职业 Build 体系、核心战斗平衡、BOSS 关卡难度及生活寻宝系统设计与团队推进。',
  },
  {
    role: '腾讯互动娱乐 ｜ 系统 / 数值策划 & 游戏策划',
    period: '2010.09 - 2016.04',
    summary:
      '腾讯上海（2014.08 - 2016.04）负责《王牌NBA》实时对抗战斗、竞技排位及特训养成（iOS 免费榜第 1、畅销榜前 10）；腾讯深圳游戏研究组（2010.09 - 2014.07）负责头部产品模型拆解与横版过关 Demo 预研，对接《全民突击》《变形金刚Online》等项目。',
  },
  {
    role: '金山软件 / 上海博康智能 ｜ 开发组长 / 软件工程师',
    period: '2007.07 - 2010.08',
    summary:
      '曾任金山软件开发组长，参与《金山毒霸企业版》网络与系统底层模块研发；早期负责监控系统前端开发。',
  },
];

export const collaborateTags = [
  'AI Agent 与工作流定制',
  '游戏系统与工具链架构',
  '独立产品联合共创',
];
