import type { Locale } from './portfolio';

export function getNanoGallery(lang: Locale) {
  const isEn = lang === 'en';
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const screens = [
    {
      id: 'progress',
      title: isEn ? 'Project progress' : '项目进度',
      caption: isEn
        ? 'Follow the arrows to see which tasks depend on others. Expand a checkpoint to see its goal, production requirements and acceptance criteria.'
        : '沿箭头查看前置依赖。展开检查点，核对目标、制作标准和验收标准。',
      alt: isEn
        ? 'The script and storyboard have passed review. The edit is awaiting review and final export is on hold.'
        : '旁白脚本和分镜已通过，画面剪辑待验收，成片输出等待前置任务完成。',
    },
    {
      id: 'tasks',
      title: isEn ? 'Task list' : '任务清单',
      caption: isEn
        ? 'Filter tasks by status, activity, plan or checkpoint. Compare a failed review with the revised submission.'
        : '按状态、活动、计划或检查点筛选，追踪任务退回和重新提交的过程。',
      alt: isEn
        ? 'The first edit failed because the captions were late. The revised cut is ready for review.'
        : '首版剪辑因字幕滞后未通过，修订版已重新提交，等待验收。',
    },
  ];

  return {
    id: 'nano-studio',
    tag: 'Nano Studio',
    title: isEn ? 'Workbench' : '调度工作台',
    media: screens.map(screen => ({
      ...screen,
      kind: 'image' as const,
      tabLabel: screen.title,
      src: `${base}/nano-studio/${screen.id}.png`,
    })),
  };
}
