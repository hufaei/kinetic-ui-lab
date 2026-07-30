export type SkillSection = {
  id: string;
  number: string;
  name: string;
  eyebrow: string;
  description: string;
  accent: "lime" | "coral" | "blue";
};

export type VocabularyExample = {
  prompt: string;
  term: string;
  explanation: string;
  demo: "rubber" | "stagger" | "shared" | "ticker";
};

export type AuditFinding = {
  severity: "HIGH" | "MEDIUM" | "LOW";
  title: string;
  evidence: string;
  target: string;
  plan: string[];
};

export type LibraryPick = {
  task: string;
  library: string;
  reason: string;
};

export const skillSections: SkillSection[] = [
  {
    id: "vocabulary",
    number: "01",
    name: "Motion Dictionary",
    eyebrow: "动效词典 · Name what you feel",
    description:
      "把模糊的视觉感受，翻译成设计师与工程师都能执行的准确动效术语。",
    accent: "lime",
  },
  {
    id: "craft",
    number: "02",
    name: "Micro Interactions",
    eyebrow: "微交互 · Invisible details compound",
    description:
      "六个微交互练习：按压、锚点、提示、Toast、错峰入场与长按确认。",
    accent: "coral",
  },
  {
    id: "physics",
    number: "03",
    name: "Physics Playground",
    eyebrow: "物理手感 · Motion you can interrupt",
    description:
      "直接操控、释放速度、边界阻尼和可重新抓取，让界面从动画变成行为。",
    accent: "blue",
  },
  {
    id: "opportunities",
    number: "04",
    name: "Motion or No Motion",
    eyebrow: "该不该动 · Restraint is a feature",
    description:
      "不是哪里都加动画。先通过频率、目的、速度和功能四道门。",
    accent: "lime",
  },
  {
    id: "audit",
    number: "05",
    name: "Motion Health",
    eyebrow: "动效诊断 · Audit before polish",
    description:
      "从整个项目中找到最高杠杆的动效问题，并生成可直接执行的整改计划。",
    accent: "coral",
  },
  {
    id: "review",
    number: "06",
    name: "Before & After",
    eyebrow: "前后对比 · Approval is earned",
    description:
      "把常见错误放进同一舞台：错误缓动、错误缩放、错误锚点和错误属性。",
    accent: "blue",
  },
  {
    id: "libraries",
    number: "07",
    name: "Tool Drawer",
    eyebrow: "工具选择 · One clear recommendation",
    description:
      "先识别任务，再给出一个明确、成熟且适合当前场景的前端库。",
    accent: "lime",
  },
  {
    id: "prototype",
    number: "08",
    name: "Variant Studio",
    eyebrow: "方案探索 · Diverge before you decide",
    description:
      "同一个危险操作，探索 Quiet、Physical、Explicit 三个真正不同的方向。",
    accent: "coral",
  },
];

export const vocabularyExamples: VocabularyExample[] = [
  {
    prompt: "“iOS 滚动到尽头，还能拉一下再弹回”",
    term: "Rubber-banding",
    explanation:
      "拖过边界时逐渐增加阻力，松手后回弹；这就是熟悉的 iOS 过度滚动手感。",
    demo: "rubber",
  },
  {
    prompt: "“多个卡片一个接一个出现”",
    term: "Stagger",
    explanation:
      "让一组元素以微小时间差依次入场，形成有秩序的级联节奏。",
    demo: "stagger",
  },
  {
    prompt: "“缩略图移动并放大成详情卡”",
    term: "Shared element transition",
    explanation:
      "同一个元素在两个空间状态间移动与变形，并始终保持视觉身份的连续性。",
    demo: "shared",
  },
  {
    prompt: "“价格数字像里程表一样滚动”",
    term: "Number ticker",
    explanation:
      "数字滚动到新值，同时使用等宽数字保持周围布局稳定，避免跳动。",
    demo: "ticker",
  },
];

export const auditFindings: AuditFinding[] = [
  {
    severity: "HIGH",
    title: "下拉菜单使用 ease-in 入场",
    evidence: "Menu.css:41 · 用户正在等待时，缓动却从慢速开始。",
    target: "180ms · cubic-bezier(0.23, 1, 0.32, 1)",
    plan: [
      "将 ease-in 替换为共享的 strong ease-out token。",
      "入场缩放保持在 0.95 到 1 之间。",
      "根据触发器锚点设置 transform-origin。",
    ],
  },
  {
    severity: "HIGH",
    title: "抽屉正在动画布局属性",
    evidence: "Drawer.tsx:88 · top 与 height 导致每帧重新布局。",
    target: "移动视觉图层，保持尺寸稳定。",
    plan: [
      "用抽屉表面的 translate3d 替代 top 位移。",
      "把内容测量移出动画循环。",
      "只在手势进行时对活动图层使用 will-change。",
    ],
  },
  {
    severity: "MEDIUM",
    title: "连续触发时 Toast 动画会重启",
    evidence: "Toast.css:19 · 每条新消息都会从第一帧重新开始。",
    target: "从当前视觉位置继续的可打断 transition。",
    plan: [
      "用 transition 状态替代入场 keyframes。",
      "让进入与退出路径在空间上对称。",
      "堆栈变化时重新指向 transform 与 opacity。",
    ],
  },
  {
    severity: "MEDIUM",
    title: "忽略了用户的动效偏好",
    evidence: "全局搜索 · 没有 prefers-reduced-motion 分支。",
    target: "保留透明度与颜色反馈，移除位移和弹簧。",
    plan: [
      "添加全局动效偏好 token。",
      "用短暂淡入淡出替代滑动与弹簧。",
      "移除错峰延迟，同时保留状态反馈。",
    ],
  },
  {
    severity: "LOW",
    title: "组件之间的时长缺乏一致性",
    evidence: "9 个交互表面使用了 14 种不同的时长。",
    target: "A compact 140 / 180 / 240ms duration scale.",
    plan: [
      "盘点现有组件的专用时长。",
      "将按压、小浮层和大表面动效映射到三个 token。",
      "仅为刻意的长按交互保留已记录的例外。",
    ],
  },
];

export const libraryPicks: LibraryPick[] = [
  {
    task: "Toasts",
    library: "Sonner",
    reason: "默认视觉完成度高、堆栈可打断，而且 API 极小。",
  },
  {
    task: "Dialogs & popovers",
    library: "Base UI",
    reason: "无样式且无障碍的基础组件，焦点、关闭与锚点几何都已处理。",
  },
  {
    task: "Drag & drop",
    library: "dnd kit",
    reason: "传感器与碰撞策略可组合，同时不绑定任何视觉系统。",
  },
  {
    task: "5,000-row list",
    library: "Virtuoso",
    reason: "为虚拟列表而生，支持可变高度，并提供可靠的滚动行为。",
  },
  {
    task: "Animated numbers",
    library: "NumberFlow",
    reason: "理解数字位数的过渡，避免直接替换文本造成跳动。",
  },
  {
    task: "Gesture motion",
    library: "Motion",
    reason: "在同一套系统里提供弹簧、布局动画、退出状态与手势值。",
  },
  {
    task: "Dashboard charts",
    library: "Recharts",
    reason: "通用静态与交互式产品图表的稳妥默认选择。",
  },
  {
    task: "Shared app state",
    library: "Zustand",
    reason: "轻量直接的状态仓库，不需要 Provider 层级，也无需逐层传参。",
  },
];
