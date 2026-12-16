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
    tag: 'CASE 01 · TABLE PIPELINE AGENT',
    metric: '3,180+ 次 · 82s',
    accentMetric: true,
    title: '游戏配表工具的 AI Agent 化改造',
    summary:
      '将多表强耦合的人工改表流程，重构为基于 MCP 与 Schema 合同的「AI 规划 + 增量 Diff 审核 + 确定性落表」生产管线。',
    orgRole: '游戏研发管线 · 核心配表工程',
    pain: '大型多人项目配置表强耦合，单次皮肤、活动或资产入版常涉及多张关联表与跨分支合并，人工检索极易漏改、误改或引发合表冲突，整表审核成本极高。',
    architecture:
      '接入表结构与源数据 MCP 服务及统一输入/输出 Schema 合同，由 Agent 动态识别关联 Sheet 并生成 original / planned 结构化方案与左右对比 Diff；严守工程边界——LLM 不直接改写 CSV 或提交版本库，由人审核 Diff 后经确定性管线落表。',
    delivery:
      '正式区累计执行 3,180+ 次任务（月使用 3,000+、平均单次耗时约 82 秒），抽样准确度评价 4.2 / 5.0 星，稳定支撑日常功能配置、多轮修改与资产入版。',
  },
  {
    id: 'c2',
    tag: 'CASE 02 · DIGITAL HUMAN PIPELINE',
    metric: 'UE 5.9 · <0.001mm',
    title: 'UE + MCP 数字人自动生产管线',
    summary:
      '打通分件高模生成、Unreal MCP 脚本化网格校准与 MetaHuman 原生绑定验收，实现可复现、可回滚的数字人工业化生产。',
    orgRole: 'Unreal Engine · 自动化资产管线',
    pain: '传统写实数字人高度依赖手工雕刻与反复重绑，AI 整身出模常导致肢体粘连、头颈偏移（断颈）与拓扑失真，难以满足游戏/影视级可复现的绑定与动画装配标准。',
    architecture:
      '设计「可编辑母版 + 独立候选分支 + 绑定装配分离」三层流程；结合分件 AI 高模生成与 Unreal MCP 编排取样、校准、验证脚本，基于 54,412 点联合模板进行五轮零位移迭代校准，并串接 342 根骨骼蒙皮核验、原生 Rig 自动装配与动画帧采样验收。',
    delivery:
      '将身体网格回写峰值误差从 9.07 mm 迭代收敛至 0.0008 mm 以内，动态蒙皮采样区外偏差 < 0.001 mm；头部与身形修改可随时回退母版、一键只读复验，无需人工重做绑定。',
  },
  {
    id: 'c3',
    tag: 'CASE 03 · KNOWLEDGE & BUG AGENT',
    metric: '高置信 90%+ · 1,850+ 次',
    accentMetric: true,
    title: '项目知识库与 Bug 自动分析系统',
    summary:
      '聚合策划文档、配表结构与缺陷单的跨职能检索引擎，面向策划与测试团队自动完成知识问答、配表核对与分级置信度 Bug 归因分析。',
    orgRole: '策划 & QA 效能 · 研发知识工程',
    pain: '长线大型团队的策划文档、配置表、版本更新与缺陷单分散在多平台，策划与测试跨部门信息对齐成本高；大量 Bug 单的初筛、查表核对与根因分派耗费大量人力。',
    architecture:
      '将策划文档、表头 Schema、源数据快照与缺陷管理系统纳入统一可检索信息源，支撑版本知识自动同步与跨职能问答；Bug 分析 Agent 引入高/中置信度分层与证据溯源机制，自动比对设计规则与线上配表输出排查结论。',
    delivery:
      '知识问答系统累计服务 90+ 策划与测试成员、运行 1,850+ 次（月使用 2,000+）；Bug 自动分析已跑通 400+ 真实缺陷单，高置信度根因总结准确率稳定保持在 90% 以上。',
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
