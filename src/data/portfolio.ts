import type { ImageMetadata } from 'astro';
import case01AiPrefill from '../assets/works/case01-ai-prefill.png';
import case01DiffReview from '../assets/works/case01-diff-review.png';
import case02CodeReport from '../assets/works/case02-code-report.jpg';

export interface NavLink {
  label: string;
  mobileIndex: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface CaseEvalMetric {
  label: string;
  shortLabel: string;
  value: string;
  sub: string;
  accent?: boolean;
}

export interface CaseEvalDimension {
  heading: string;
  items: CaseEvalMetric[];
}

export interface CaseEvalScenario {
  name: string;
  count: number;
  meta: string;
}

export interface CaseBugEvidenceItem {
  layer: string;
  target: string;
  detail: string;
}

export interface CaseAssistantStat {
  value: string;
  label: string;
  accent?: boolean;
}

export interface CaseAssistantDiffSample {
  cell: string;
  field: string;
  before: string;
  after: string;
}

export type CaseMediaItem =
  | {
      kind: 'image';
      id: string;
      tabLabel: string;
      title: string;
      caption: string;
      image: ImageMetadata;
      alt: string;
    }
  | {
      kind: 'eval';
      id: string;
      tabLabel: string;
      title: string;
      caption: string;
      period: string;
      source: string;
      usage: CaseEvalDimension;
      effect: CaseEvalDimension;
      breakdownTitle?: string;
      scenarios?: CaseEvalScenario[];
      footnote?: string;
    }
  | {
      kind: 'assistant';
      id: string;
      tabLabel: string;
      title: string;
      caption: string;
      systemTag: string;
      gateBadge: string;
      subjectLine: string;
      sourceLine: string;
      stats: CaseAssistantStat[];
      samples: CaseAssistantDiffSample[];
      riskNote: string;
    }
  | {
      kind: 'bug';
      id: string;
      tabLabel: string;
      title: string;
      caption: string;
      issueId: string;
      issueTitle: string;
      confidence: string;
      agentVersion: string;
      rootCategory: string;
      summary: string;
      fixAdvice: string;
      evidence: CaseBugEvidenceItem[];
    };

export interface CaseStudy {
  id: string;
  tag: string;
  metric: string;
  accentMetric?: boolean;
  title: string;
  summary: string;
  media: CaseMediaItem[];
  orgRole: string;
  pain: string;
  architecture: string;
  delivery: string;
}

export interface ToolTrimItem {
  id: 'excel' | 'knowledge' | 'engine';
  heavyTool: string;
  heavyPain: string;
  trimAction: string;
  tailoredTool: string;
  tailoredValue: string;
}

export const siteMeta = {
  title: '周笑宇 — 资深技术策划 · AI Agent 与游戏研发管线',
  description:
    '周笑宇 — 资深技术策划负责人。历经腾讯、字节跳动、沐瞳与无端一线商业项目，专注游戏系统架构、研发工具链与生产级 AI Agent 工程落地。',
  name: '周笑宇',
  englishName: 'ZHOU XIAOYU',
  eyebrow: 'SHANGHAI · AI AGENT × GAME PRODUCTION PIPELINES',
  email: '150273112@qq.com',
  location: '上海 · UTC+8',
  education: '江苏大学 ｜ 计算机科学与技术 ｜ 工学学士',
  techStack:
    'Python · C# · Lua · C/C++（底层基础）· SQL · Git / SVN 管线 · Unity Editor 扩展 · AI Agent（Diff 审核 / 知识库检索 / 写案辅助）',
  printSubtitle: '资深技术策划负责人｜游戏系统架构 · AI Agent 与研发效能',
  printMeta: '上海 ｜ 150273112@qq.com ｜ 江苏大学 · 计算机科学与技术（工学学士）',
};

export const navLinks: NavLink[] = [
  { label: 'Nano Studio', mobileIndex: '00', href: '#nano-studio' },
  { label: '精选案例', mobileIndex: '01', href: '#works' },
  { label: '落地理念', mobileIndex: '02', href: '#philosophy' },
  { label: '工具本质', mobileIndex: '03', href: '#toolcraft' },
];

export const heroStats: HeroStat[] = [
  { value: '3,180+ 次', label: '配表 Agent 累计交付（提效 66.7%）' },
  { value: '1,859+ 次', label: '小助手维护与研发知识问答（90+ 成员）' },
  { value: '90%+', label: '400+ 真实 Bug 自动归因高置信准确率' },
];

export const selectedWorks: CaseStudy[] = [
  {
    id: 'c1',
    tag: 'CASE 01 · TABLE PIPELINE AGENT',
    metric: '提效 66.7% · 3,180+ 次',
    accentMetric: true,
    title: '策划配表流程的 AI Agent 改造',
    summary:
      '此前无专用配表工具，策划需直改多本强耦合 Excel 源表并跨分支合并，在表格、引擎与文档间反复切换；单批 5 资产约耗时 1.5 天，全量核对极易漏改错改。',
    media: [
      {
        kind: 'eval',
        id: 'eval-metrics',
        tabLabel: '成效量化',
        title: '使用量 × 使用效果 · 生产实测量化',
        caption: '重构为四层协同与人审 Diff 管线后：累计交付 3,180+ 次，5 资产入版由 1.5 天压至 0.5 天（82s/次 · 4.2★）。',
        period: 'WDcloud + 钉钉多维表实测',
        source: '正式区累计 + 近 7 天统计',
        usage: {
          heading: '使用量 · USAGE',
          items: [
            { label: '正式区累计交付', shortLabel: '累计交付', value: '3,180+ 次', sub: '日常改表与资产入版' },
            { label: '近 7 天任务量', shortLabel: '近 7 天', value: '146 次', sub: 'v0.2.162 实测运行' },
            { label: '反馈抽样规模', shortLabel: '抽样反馈', value: '80 次', sub: '覆盖 5 类典型策划场景' },
          ],
        },
        effect: {
          heading: '使用效果 · EFFECT',
          items: [
            { label: '5 资产入版提效', shortLabel: '单批提效', value: '66.7%', sub: '1.5 天 → 0.5 天（12h→4h）', accent: true },
            { label: '平均单次耗时', shortLabel: '单次均耗', value: '82 秒', sub: '秒级定位与增量方案生成' },
            { label: '评价与节时', shortLabel: '用户评价', value: '4.2 ★', sub: '80 次样本合计节约 +15h', accent: true },
          ],
        },
        breakdownTitle: '抽样反馈场景分布（合计 80 次 · 节约 +15 小时 · 均分 4.2 星）',
        scenarios: [
          { name: '综合辅助与问答回归', count: 31, meta: '+4h · 4.0 ★' },
          { name: '功能配置（皮肤 / 摆件）', count: 22, meta: '+5h · 4.0 ★' },
          { name: '功能配置（回归及多表）', count: 12, meta: '+4h · 4.0 ★' },
          { name: '配表内容检索', count: 8, meta: '+1h · 4.0 ★' },
          { name: '业务经验查询与辅助', count: 7, meta: '+1h · 5.0 ★' },
        ],
        footnote: '抽样 80 次 · 节约 +15h · 1.5d→0.5d',
      },
      {
        kind: 'image',
        id: 'ai-prefill',
        tabLabel: 'AI 预填配置',
        title: 'AI 预填草稿 · 业务配置变更工作台',
        caption: '自然语言输入直接生成 3 条待审核变更，将多表字段收敛为可读的业务语义表单。',
        image: case01AiPrefill,
        alt: 'SOC 配置变更工作台截图，展示自然语言 AI 预填草稿与十连抽奖池奖励结构化变更清单',
      },
      {
        kind: 'image',
        id: 'diff-review',
        tabLabel: 'Diff 审核',
        title: '左右增量 Diff · 原始 CSV vs 计划 CSV',
        caption: '红绿高亮逐行对比删改与新增记录，LLM 不直写源表，人审 Diff 后确定性落表。',
        image: case01DiffReview,
        alt: 'SOC TABLE 表格差异审核界面截图，左右并排高亮展示原始 CSV 与计划 CSV 的删改与新增差异',
      },
    ],
    orgRole: '游戏研发管线 · 正式区高频生产',
    pain: '此前没有专用配表工具，策划直接打开多本大型 Excel 源表手工录入并跨分支合并，在 Excel、Unity 与规范文档间频繁切换；单批 5 个资产需约 1.5 天，且整表核对极易漏改、改错引发导表冲突。',
    architecture:
      '接入表结构与源数据 MCP 服务及统一 Input/Output Schema 合同，按「版本产物层 / 调度层 / 工具层 / 验证层」拆分职责；Agent 动态识别关联 Sheet 并输出 original / planned 结构化修改方案与左右对比 Diff，LLM 绝不直写 CSV 或提交版本库，最终经人工审核 Diff 后确定性落表。',
    delivery:
      '建筑皮肤实测一批 5 个资产总耗时由 1.5 天压缩至 0.5 天（12h → 4h，提效 66.7%）；正式区累计执行 3,180+ 次任务、近 7 天 146 次平均耗时 82 秒，抽样反馈合计节约 +15 小时、准确度评价 4.2 / 5.0 星。',
  },
  {
    id: 'c2',
    tag: 'CASE 02 · KNOWLEDGE & BUG AGENT',
    metric: '高置信 90%+ · 90+ 成员',
    accentMetric: true,
    title: '项目知识库与 Bug 自动分析系统',
    summary:
      '长线团队的策划文档、配表结构、代码与 Redmine 缺陷单分散在多平台，跨部门查证对齐成本极高；大量 Bug 单的初筛、查表比对与根因分派长期消耗研发工时。',
    media: [
      {
        kind: 'eval',
        id: 'eval-metrics-c2',
        tabLabel: '成效量化',
        title: '使用量 × 使用效果 · 知识与 Bug 归因',
        caption: '打通游戏小助手、策划案、源码与 Redmine 后：服务 90+ 成员问答 1,859+ 次，400+ Bug 高置信归因 90%+。',
        period: '正式区生产 + Redmine 归因实测',
        source: '小助手维护 & 码上知道 & Bug Analyzer',
        usage: {
          heading: '使用量 · USAGE',
          items: [
            { label: '知识问答累计', shortLabel: '问答累计', value: '1,859+ 次', sub: '月使用峰值 2,000+ 次' },
            { label: '服务研发成员', shortLabel: '覆盖成员', value: '90+ 人', sub: '策划 & QA 团队常态使用' },
            { label: '近 7 天调用', shortLabel: '近 7 天', value: '126 次', sub: 'v0.1.139 后台运行实测' },
          ],
        },
        effect: {
          heading: '使用效果 · EFFECT',
          items: [
            { label: '高置信归因准确率', shortLabel: '归因准确', value: '90%+', sub: '高/中置信分级 + 证据溯源', accent: true },
            { label: '跑通真实缺陷单', shortLabel: '缺陷单量', value: '400+ 单', sub: 'Redmine 批处理自动归因' },
            { label: '跨源定位维度', shortLabel: '溯源范围', value: '4 源联动', sub: '小助手 + 配表 + 源码 + 截图', accent: true },
          ],
        },
        breakdownTitle: '跨源自动排查能力覆盖（小助手维护 + 知识检索 + Redmine 归因）',
        scenarios: [
          { name: '配置表 + 客户端/服务端源码联合归因', count: 95, meta: '高置信主路径' },
          { name: '游戏小助手「知己」41 主体多源增量维护', count: 92, meta: '零误写人审' },
          { name: 'Redmine 附件截图多模态核查', count: 88, meta: '已接入批处理' },
          { name: '外放形式判定（Patch / 换包 / 无需外放）', count: 90, meta: '自动建议回写' },
        ],
        footnote: '覆盖 90+ 成员 · 41 小助手主体 · 400+ Bug 归因',
      },
      {
        kind: 'image',
        id: 'code-report',
        tabLabel: '代码核实',
        title: '码上知道 · 多轮追问与证据溯源报告',
        caption: '聚合代码库、策划文档与配置表索引，面向策划与 QA 输出带源码行号的排查结论。',
        image: case02CodeReport,
        alt: '码上知道界面截图，展示多轮对话追问与 LogicGrid 代码核实调查报告',
      },
      {
        kind: 'bug',
        id: 'redmine-bug',
        tabLabel: 'Bug 归因',
        title: 'Redmine #166300 · SOC Bug Agent 自动分析',
        caption: '真实 Redmine 缺陷单自动归因实录：联合核查 2 张截图、Excel 配表与端/服 C# 源码。',
        issueId: '#166300',
        issueTitle: '【战狗】仅用作图标查找的配置行误显示为空奖励卡',
        confidence: '高置信度',
        agentVersion: 'soc-bug-batch-analyzer v0.1.136',
        rootCategory: '配置行语义与 UI 奖励列表消费边界错配',
        summary:
          '自动识别 236_战狗职业等级表 第 51 行为纯图标查找行（rewardsId=0）；定位客户端 MgrWarDogsCareer.BuildRewardLevels 未过滤非奖励行且 UiWarDogProfession 因消耗为 0 渲染为“额外附赠”空卡，并确认服务端已拦截发放，无经济风险。',
        fixAdvice:
          '只接纳奖励序号与奖励 ID 均大于 0 的配置行，保留纯图标行供图标查询；切勿用“消耗为 0”过滤，避免误删合法免费奖励。',
        evidence: [
          {
            layer: 'Excel 配表',
            target: '236_战狗职业等级表.xlsx (第 51 行)',
            detail: '标注“仅用作图标查找”，rewardsRollId / rewardsId / 消耗均为空',
          },
          {
            layer: '客户端 JSON',
            target: 'play_tbwardogsjoblevelunlock.json (L570–578)',
            detail: '导出配置保留 jobLevel=21 条目，rewardsId 规范化为 0',
          },
          {
            layer: '客户端 C#',
            target: 'MgrWarDogsCareer.cs (L1032–1068) & UiWarDogProfession.cs',
            detail: 'BuildRewardLevels 未校验奖励槽位有效性，0 消耗回退显示“额外附赠”',
          },
          {
            layer: '服务端 & 截图',
            target: 'PlayerDataServiceHostEntityHotfixWardogs.cs + 2 张附件截图',
            detail: '服务端 TryUnlockRoll 校验奖励 ID>0，确认无道具误发风险；定位为客户端展示缺陷',
          },
        ],
      },
      {
        kind: 'assistant',
        id: 'assistant-maintenance',
        tabLabel: '小助手维护',
        title: '游戏小助手（知己）· 知识库更新维护',
        caption: '托管游戏内小助手 41 个业务主体；三源 CSV 对照线上基线生成 43 项逐格 Diff 并隔离 19 项风险，人审后入库。',
        systemTag: '知己系统 v0.2.149 · 游戏内小助手',
        gateBadge: '0 正式误写 · 待人审',
        subjectLine: '【小程序&官网】42 Sheet / 41 主体（示例：34-知己-生存手册）',
        sourceLine: 'publish_s3 三源 CSV（一级 6 / 二级 115 / 内容 190 · 共 311 行）→ A1:B172',
        stats: [
          { value: '154 行', label: '旧正文保留（141 未变）' },
          { value: '17 行', label: '新增正文（11 页签段）', accent: true },
          { value: '43 项', label: '逐格前值 / 新值 Diff', accent: true },
          { value: '19 项', label: '风险条目主动隔离' },
        ],
        samples: [
          {
            cell: 'A61',
            field: '页签更名',
            before: '每日简报',
            after: '每日计划',
          },
          {
            cell: 'B4',
            field: '领地维护规则',
            before: '说明工具柜材料抵御建筑腐蚀与查看时长。',
            after: '补充“腐蚀倒计时由维护时长最短的材料决定”。',
          },
          {
            cell: 'A40:B41',
            field: '新增页签段',
            before: '（空）',
            after: '新增「烹饪台」「鸡舍」等 11 个页签段（共 17 行）。',
          },
        ],
        riskNote: '7 项隐藏页签 + 12 项缺少可靠二级归属内容不猜测插入；保留 141 行无变化旧正文，待人工核对后复制入库。',
      },
    ],
    orgRole: '策划 & QA 效能 · 正式区高频生产',
    pain: '长线大团队的策划文档、配表结构、游戏内小助手内容与 Redmine 缺陷单分散在多平台，跨部门对齐与小助手内容随版本维护成本极高；大量 Bug 单初筛查表持续消耗研发工时。',
    architecture:
      '将游戏内小助手「知己」41 个知识主体、策划文档、代码仓库、表头 Schema 与 Redmine 缺陷单纳入统一检索与更新管线；小助手内容改由多源 CSV 对照线上基线生成逐格 Diff 并隔离风险条目，Bug 分析则按高/中置信度分层输出端服源码与配表证据链。',
    delivery:
      '知识问答 Agent 在正式区累计服务 90+ 策划与测试成员、运行 1,859+ 次（月使用 2,000+）；游戏小助手维护实现多源增量更新零误写；Bug 自动分析已跑通 400+ 真实缺陷单，高置信度根因准确率稳定保持 90% 以上。',
  },
];

export const toolTrims: ToolTrimItem[] = [
  {
    id: 'excel',
    heavyTool: 'Excel / 多本大表',
    heavyPain: '灵活度过高：任意单元格可改、跨表无边界（保留 .xlsx / CSV 存储）',
    trimAction: '收窄编辑边界',
    tailoredTool: '需求 → 改表交付 · 增量 Diff 工具',
    tailoredValue: '保留原表存储格式，收束整表自由度，重定义为「需求定位字段 + original/planned 增量 Diff + 确定性落表」局部迭代管线',
  },
  {
    id: 'knowledge',
    heavyTool: '多平台文档 & Redmine',
    heavyPain: '灵活度过高：口径自由、多端分散难对齐（保留原库表结构）',
    trimAction: '收束校对口径',
    tailoredTool: '问题 → 归因 / 更新 · 跨源协同工具',
    tailoredValue: '不迁移原有文档与单据库，收敛自由编辑风险，重定义为「三源 CSV 增量核对 + 端服源码/配表归因」稳定更新管线',
  },
  {
    id: 'engine',
    heavyTool: 'Unity / 完整引擎工程',
    heavyPain: '灵活度过高：全工程任意改动、跨端联查易误触（保留原生存储）',
    trimAction: '收束工程入口',
    tailoredTool: '设计 → 工程核验 · 只读探针与入版 Pipeline',
    tailoredValue: '保留引擎原有代码与资产存储，将开放式全工程翻查收敛为只读源码索引、配置比对与入版校验标准指令',
  },
];

export const studioPedigree: string[] = [
  '腾讯互动娱乐',
  '字节跳动',
  '沐瞳科技',
  '杭州无端科技',
];

export const collaborateTags = [
  '资深技术策划 / 技术策划负责人',
  'AI Agent 与研发效能工具链',
  '游戏工业级系统与生产管线架构',
];
