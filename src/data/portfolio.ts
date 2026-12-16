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

export interface ToolTrimItem {
  id: 'excel' | 'blender' | 'engine';
  heavyTool: string;
  heavyPain: string;
  trimAction: string;
  tailoredTool: string;
  tailoredValue: string;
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
  { label: '工具本质', mobileIndex: '03', href: '#toolcraft' },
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

export const toolTrims: ToolTrimItem[] = [
  {
    id: 'excel',
    heavyTool: 'Excel / 多本大表',
    heavyPain: '全量单元格 · 易手误 · 难合表',
    trimAction: '裁掉整表操作',
    tailoredTool: 'Excel 剪裁版 · 局部 Diff 工具',
    tailoredValue: '只暴露关联字段与 original/planned 增量对比，供 AI 调度与策划秒审落表',
  },
  {
    id: 'blender',
    heavyTool: 'Blender / 3D 建模软件',
    heavyPain: '功能庞杂 · 手工重绑成本高',
    trimAction: '裁掉冗余雕刻',
    tailoredTool: 'Blender 剪裁版 · 局部校准工具',
    tailoredValue: '锁死标准拓扑与联合模板，只开放局部形变与零位移脚本复验',
  },
  {
    id: 'engine',
    heavyTool: 'Unity / UE 完整引擎',
    heavyPain: '面板繁杂 · 跨工具切换耗时',
    trimAction: '收束专属管线',
    tailoredTool: '引擎专属 Pipeline · MCP 自动化入口',
    tailoredValue: '将资产入版校验、MetaHuman 原生装配与场景自动截图封装为标准指令',
  },
];

export const studioPedigree: string[] = [
  '腾讯互动娱乐',
  '字节跳动',
  '沐瞳科技',
  '杭州无端科技',
];

export const collaborateTags = [
  'AI Agent 与工作流定制',
  '游戏系统与工具链架构',
  '独立产品联合共创',
];
