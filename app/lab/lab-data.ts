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
      "Resistance and snap-back when you drag past a boundary—the familiar iOS overscroll feel.",
    demo: "rubber",
  },
  {
    prompt: "“多个卡片一个接一个出现”",
    term: "Stagger",
    explanation:
      "Animate several items one after another with a small delay between each, creating a cascade.",
    demo: "stagger",
  },
  {
    prompt: "“缩略图移动并放大成详情卡”",
    term: "Shared element transition",
    explanation:
      "An element travels and transforms from one position into another while keeping its identity.",
    demo: "shared",
  },
  {
    prompt: "“价格数字像里程表一样滚动”",
    term: "Number ticker",
    explanation:
      "Digits roll or count to a new value while tabular widths keep the surrounding layout still.",
    demo: "ticker",
  },
];

export const auditFindings: AuditFinding[] = [
  {
    severity: "HIGH",
    title: "Dropdowns enter with ease-in",
    evidence: "Menu.css:41 · cubic-bezier starts slowly at the watched moment.",
    target: "180ms · cubic-bezier(0.23, 1, 0.32, 1)",
    plan: [
      "Replace ease-in with the shared strong ease-out token.",
      "Keep the opening scale between 0.95 and 1.",
      "Set transform-origin from the trigger anchor.",
    ],
  },
  {
    severity: "HIGH",
    title: "Drawer animates layout properties",
    evidence: "Drawer.tsx:88 · top and height recalculate layout every frame.",
    target: "Translate the surface; keep dimensions stable.",
    plan: [
      "Replace top movement with translate3d on the drawer surface.",
      "Move content measurement outside the animation loop.",
      "Hint the active surface with will-change only during the gesture.",
    ],
  },
  {
    severity: "MEDIUM",
    title: "Toast keyframes restart on rapid input",
    evidence: "Toast.css:19 · every new item restarts from the first frame.",
    target: "Interruptible transition from the current presentation value.",
    plan: [
      "Replace the entrance keyframes with transition state.",
      "Keep enter and dismiss paths spatially symmetric.",
      "Retarget transform and opacity when the stack changes.",
    ],
  },
  {
    severity: "MEDIUM",
    title: "Motion preference is ignored",
    evidence: "Global search · no prefers-reduced-motion branch exists.",
    target: "Keep opacity and color; remove travel and spring.",
    plan: [
      "Add a global motion preference token.",
      "Swap slides and springs for short crossfades.",
      "Remove stagger delays while preserving status feedback.",
    ],
  },
  {
    severity: "LOW",
    title: "Durations drift between components",
    evidence: "14 unique duration values across 9 interactive surfaces.",
    target: "A compact 140 / 180 / 240ms duration scale.",
    plan: [
      "Inventory existing component-specific values.",
      "Map press, small overlay, and large surface motion to three tokens.",
      "Retain documented exceptions for deliberate holds.",
    ],
  },
];

export const libraryPicks: LibraryPick[] = [
  {
    task: "Toasts",
    library: "Sonner",
    reason: "Beautiful defaults, interruptible stacks, and an extremely small API.",
  },
  {
    task: "Dialogs & popovers",
    library: "Base UI",
    reason: "Accessible unstyled primitives with focus, dismissal, and anchor geometry handled.",
  },
  {
    task: "Drag & drop",
    library: "dnd kit",
    reason: "Composable sensors and collision strategies without committing to a visual system.",
  },
  {
    task: "5,000-row list",
    library: "Virtuoso",
    reason: "Purpose-built virtualization with variable heights and dependable scrolling behavior.",
  },
  {
    task: "Animated numbers",
    library: "NumberFlow",
    reason: "Digit-aware transitions avoid the jitter of replacing raw text.",
  },
  {
    task: "Gesture motion",
    library: "Motion",
    reason: "Springs, layout animation, exit states, and gesture-driven values in one system.",
  },
  {
    task: "Dashboard charts",
    library: "Recharts",
    reason: "A clear default for general static and interactive product charts.",
  },
  {
    task: "Shared app state",
    library: "Zustand",
    reason: "Small, direct state stores without a provider hierarchy or prop-drilling web.",
  },
];
