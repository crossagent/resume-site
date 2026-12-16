export interface NavLink {
  label: string;
  mobileIndex: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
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

export interface PhilosophyStep {
  index: string;
  accentIndex?: boolean;
  title: string;
  description: string;
  boundary: string;
}

export type WorkflowActor = 'human' | 'ai' | 'gate' | 'tool';

export interface WorkflowNode {
  step: string;
  title: string;
  actor: WorkflowActor;
  actorLabel: string;
  action: string;
  note: string;
}

export interface WorkflowContrast {
  dimension: string;
  humanOnly: string;
  humanAi: string;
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
  eyebrow: 'SHANGHAI · AI AGENT × GAME PRODUCTION PIPELINES',
  email: '150273112@qq.com',
  location: '上海 · UTC+8',
  education: '江苏大学 ｜ 计算机科学与技术 ｜ 工学学士',
  techStack:
    'Python · C# · Lua · C/C++（底层基础）· SQL · Git / SVN 管线 · Unity Editor 扩展 · AI Agent（Diff 审核 / 知识库检索 / 写案辅助）',
  printSubtitle: '独立产品与系统架构实践｜技术策划负责人 · AI Agent 与研发效能',
  printMeta: '上海 ｜ 150273112@qq.com ｜ 江苏大学 · 计算机科学与技术（工学学士）',
};

export const navLinks: NavLink[] = [
  { label: '精选案例', mobileIndex: '01', href: '#works' },
  { label: '落地理念', mobileIndex: '02', href: '#philosophy' },
  { label: '过往履历', mobileIndex: '03', href: '#track-record' },
];

export const heroStats: HeroStat[] = [
  { value: '3,180+ 次', label: '配表 Agent 交付（省时 66.7%）' },
  { value: '90%+', label: '高置信 Bug 自动归因准确率' },
  { value: '< 0.001mm', label: 'UE + MCP 数字人校准精度' },
];

export const selectedWorks: CaseStudy[] = [
  {
    id: 'c1',
    tag: 'CASE 01 · TABLE PIPELINE AGENT',
    metric: '提效 66.7% · 3,180+ 次',
    accentMetric: true,
    title: '游戏配表工具的 AI Agent 化改造',
    summary:
      '将多表强耦合的人工改表流程，重构为「版本产物 / 调度 / 工具 / 验证」四层协同的 AI 规划与增量 Diff 审核管线。',
    orgRole: '游戏研发管线 · 正式区高频生产',
    pain: '大型多人项目皮肤、活动与资产入版涉及多本关联大表与跨分支合并，策划在 Excel、Unity 与规范文档间频繁切换，单批 5 个资产需约 1.5 天且整表核对极易漏改出错。',
    architecture:
      '接入表结构与源数据 MCP 服务及统一 Input/Output Schema 合同，按「版本产物层 / 调度层 / 工具层 / 验证层」拆分职责；Agent 动态识别关联 Sheet 并输出 original / planned 结构化修改方案与左右对比 Diff，LLM 绝不直写 CSV 或提交版本库，最终经人工审核 Diff 后确定性落表。',
    delivery:
      '建筑皮肤实测一批 5 个资产总耗时由 1.5 天压缩至 0.5 天（12h → 4h，提效 66.7%）；正式区累计执行 3,180+ 次任务、平均单次耗时约 82 秒，抽样用户准确度评价 4.2 / 5.0 星。',
  },
  {
    id: 'c2',
    tag: 'CASE 02 · KNOWLEDGE & BUG AGENT',
    metric: '高置信 90%+ · 90+ 成员',
    accentMetric: true,
    title: '项目知识库与 Bug 自动分析系统',
    summary:
      '聚合策划文档、配表 Schema、版本更新与缺陷单的跨职能检索引擎，面向策划与测试团队自动完成知识问答、配表核对与分级置信度 Bug 归因。',
    orgRole: '策划 & QA 效能 · 正式区高频生产',
    pain: '长线大团队的策划文档、配置表结构、版本手册与 Redmine 缺陷单分散在多平台，策划与测试跨部门对齐成本高；大量 Bug 单的初筛、查表比对与责任分派消耗大量研发工时。',
    architecture:
      '将策划文档、表头 Schema、源数据快照与缺陷单纳入统一可检索信息源，结合版本内容自动更新与审查管线保障知识时效；Bug 分析 Agent 引入高/中置信度分层与证据溯源机制，自动对照设计规则与当前配表输出排查结论与修复线索。',
    delivery:
      '知识问答 Agent 在正式区累计服务 90+ 策划与测试成员、运行 1,859+ 次（月使用 2,000+）；Bug 自动分析已跑通 400+ 真实缺陷单，高置信度根因总结准确率稳定保持在 90% 以上。',
  },
  {
    id: 'c3',
    tag: 'CASE 03 · DIGITAL HUMAN PIPELINE',
    metric: 'UE 5.9 · <0.001mm',
    accentMetric: false,
    title: 'UE + MCP 数字人自动生产管线',
    summary:
      '打通分件高模生成、Unreal MCP 脚本化网格校准与 MetaHuman 原生绑定验收，实现可复现、可回滚的数字人工业化生产。',
    orgRole: 'Unreal Engine · 自动化资产管线',
    pain: '传统写实数字人高度依赖手工雕刻与反复重绑，AI 整身出模易导致肢体粘连、头颈偏移（断颈）与拓扑失真，难以达到可复现、可回溯的绑定与动画装配标准。',
    architecture:
      '建立「可编辑母版 + 独立候选分支 + 绑定装配分离」三层流程；结合分件 AI 高模生成、Blender 裸身对齐与 Unreal MCP 脚本编排（54,412 点联合模板五轮零位移校准），串接 342 根骨骼蒙皮核验、MetaHuman 原生自动装配及四帧动画采样与五视角镜头验收。',
    delivery:
      '将身体网格回写峰值误差从 9.07 mm 迭代收敛至 0.0008 mm 以内，动态蒙皮测试区外偏差 < 0.001 mm；头部与身形修改可随时回退母版并一键只读复验，无需人工重做绑定。',
  },
];

export const philosophySteps: PhilosophyStep[] = [
  {
    index: '01 · 边界切分 / AI 承担高熵探索',
    accentIndex: true,
    title: '把信息检索与方案草拟交给 AI',
    description:
      '游戏研发充斥大量跨表关联、文档核对、缺陷初筛与多方案试错。将这类高上下文、高重复的探索工作交给 AI Agent，把人从“翻表、找资料、写初稿”的机械消耗中解放出来。',
    boundary: 'AI 主导 · 跨源检索 / 关联推理 / 增量草稿',
  },
  {
    index: '02 · 契约隔离 / 工具锁死确定性',
    title: '用协议与脚本隔开“概率”和“生产”',
    description:
      '绝不让大模型直接改动线上资产、重写配置表或破坏标准拓扑。通过 MCP、Schema 合同、Diff 对比与数值校验脚本，把 AI 的概率输出收束进可验证、可回滚的确定性管线。',
    boundary: '工程护栏 · MCP 协议 / Schema 校验 / Diff 门禁',
  },
  {
    index: '03 · 决策上移 / 人类把控价值与验收',
    title: '让人聚焦判断、审美与最终拍板',
    description:
      '用分级置信度、最小化 Diff 与母版对照将审核成本压到最低——人类不再从零搬砖，而是站在更高维度负责玩法目标定义、美术品控、例外裁决与正式区放行。',
    boundary: '人类主导 · 目标定义 / 关键审核 / 最终交付',
  },
];

export const humanOnlyWorkflow: WorkflowNode[] = [
  {
    step: '01',
    title: '布置任务',
    actor: 'human',
    actorLabel: '人类全包',
    action: '文档/口头下发需求，人工拆解目标与影响范围',
    note: '跨部门反复口头对齐',
  },
  {
    step: '02',
    title: '翻查资料',
    actor: 'human',
    actorLabel: '人类全包',
    action: '手动翻多本大表、历史策划案、资产路径与缺陷单',
    note: '上下文割裂，极易漏查',
  },
  {
    step: '03',
    title: '手工执行',
    actor: 'human',
    actorLabel: '人类全包',
    action: '逐行改 Excel、手调资产、跨工具导出与拼接',
    note: '机械搬砖，手误高发',
  },
  {
    step: '04',
    title: '全量自查',
    actor: 'human',
    actorLabel: '人类全包',
    action: '肉眼通览整张大表或手动跑验，排查合表冲突',
    note: '审核体积大，难兜底',
  },
  {
    step: '05',
    title: '交付成果',
    actor: 'human',
    actorLabel: '人类全包',
    action: '手工提交版本并上线验证，依赖老员工个人经验',
    note: '约 1.5 天/批 · 返工成本高',
  },
];

export const humanAiWorkflow: WorkflowNode[] = [
  {
    step: '01',
    title: '布置任务',
    actor: 'human',
    actorLabel: '人 · 定目标',
    action: '自然语言说明需求与约束，给参考样板即可启动',
    note: '人类只定标准与边界',
  },
  {
    step: '02',
    title: '跨源检索',
    actor: 'ai',
    actorLabel: 'AI Agent',
    action: '通过 MCP 秒级读取表结构、文档、资产源与缺陷单',
    note: '自动定位全部关联上下文',
  },
  {
    step: '03',
    title: '方案生成',
    actor: 'ai',
    actorLabel: 'AI Agent',
    action: '生成 original/planned 方案、归因报告或校准脚本',
    note: 'AI 绝不直写正式生产库',
  },
  {
    step: '04',
    title: '门禁审核',
    actor: 'gate',
    actorLabel: '工具 + 人审',
    action: 'Schema 与脚本先拦违规，人只审最小 Diff 与置信度',
    note: '审核量压缩 90%，一键拍板',
  },
  {
    step: '05',
    title: '交付成果',
    actor: 'tool',
    actorLabel: '确定性落表',
    action: '确定性脚本执行落表、装配或归档，全链路留痕',
    note: '约 0.5 天/批 · 可追溯可回滚',
  },
];

export const workflowContrasts: WorkflowContrast[] = [
  {
    dimension: '人类精力分配',
    humanOnly: '串行扛下全部 5 个环节，70%+ 时间耗在查表与搬砖',
    humanAi: '退出中间 3 环高耗作业，聚焦「布置目标 + 审 Diff 拍板」',
  },
  {
    dimension: '审核与风控对象',
    humanOnly: '肉眼通览整张大表或全量资产，漏改错改难发现',
    humanAi: 'Schema/脚本前置拦截，人只需核对最小增量 Diff 与证据链',
  },
  {
    dimension: '交付速度与稳定性',
    humanOnly: '单批约 1.5 天，强依赖个人熟练度，返工代价大',
    humanAi: '压缩至 0.5 天（-66.7%），标准可复用、结果可回滚',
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
