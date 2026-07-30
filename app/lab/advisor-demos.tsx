"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import { useLab } from "./lab-context";
import { auditFindings, libraryPicks } from "./lab-data";

const opportunities = [
  {
    title: "保存按钮缺少按压反馈",
    context: "这个主操作每天会被使用几十次，却没有 active 状态。",
    decision: "Animate",
    purpose: "反馈",
    frequency: "每天数十次",
    reason:
      "140ms 的轻微缩小能确认界面接收了操作，同时不会延迟真正的动作。",
  },
  {
    title: "首次发布成功时刻",
    context: "创作者完成五分钟设置后，发布了第一个项目。",
    decision: "Animate",
    purpose: "愉悦感",
    frequency: "低频",
    reason:
      "愉悦感预算应该花在这里：低频、单次、具有情绪价值的里程碑。",
  },
  {
    title: "键盘命令面板",
    context: "熟练用户每天会打开和关闭这个面板数百次。",
    decision: "Reject",
    purpose: "频率门槛",
    frequency: "每天 100+ 次",
    reason:
      "键盘意图已经足够明确，任何入场动画都会变成反复出现的延迟。",
  },
  {
    title: "装饰性金融图表",
    context: "用户比较数据时，实时账户数值仍在脉冲和漂浮。",
    decision: "Reject",
    purpose: "功能门槛",
    frequency: "持续发生",
    reason:
      "用户需要读取并据此行动，装饰性动效会与核心任务争夺注意力。",
  },
] as const;

const comparisons = [
  {
    id: "easing",
    label: "EASING",
    before: "ease-in · 300ms",
    after: "strong ease-out · 180ms",
    why: "立即响应，再有控制地收束。",
  },
  {
    id: "scale",
    label: "SCALE",
    before: "scale(0)",
    after: "scale(0.95) + opacity",
    why: "物理世界里的物体不会凭空从零出现。",
  },
  {
    id: "origin",
    label: "ORIGIN",
    before: "center",
    after: "trigger anchor",
    why: "空间锚点解释了这个界面从哪里出现。",
  },
  {
    id: "properties",
    label: "PROPERTIES",
    before: "transition: all",
    after: "transform, opacity",
    why: "明确指定属性，把工作留在合成层。",
  },
  {
    id: "layout",
    label: "PERFORMANCE",
    before: "left: 120px",
    after: "translateX(120px)",
    why: "移动图层，而不是反复计算页面布局。",
  },
  {
    id: "reduced",
    label: "ACCESSIBILITY",
    before: "full travel",
    after: "short crossfade",
    why: "保留信息理解，同时移除可能造成眩晕的位移。",
  },
] as const;

export function OpportunityGate() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<"Animate" | "Reject" | null>(null);
  const scenario = opportunities[index];
  const correct = guess === scenario.decision;

  function nextScenario() {
    setIndex((value) => (value + 1) % opportunities.length);
    setGuess(null);
  }

  return (
    <div className="opportunity-layout">
      <div className="gate-steps" aria-label="判断动画机会的四道门">
        {["频率 Frequency", "目的 Purpose", "速度 Speed", "功能 Function"].map((step, stepIndex) => (
          <div key={step}>
            <span>0{stepIndex + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>

      <article className="decision-card">
        <div className="decision-topline">
          <span>情境 0{index + 1}</span>
          <span>{scenario.frequency}</span>
        </div>
        <h3>{scenario.title}</h3>
        <p>{scenario.context}</p>

        {!guess ? (
          <div className="decision-actions">
            <button onClick={() => setGuess("Animate")} type="button">
              <span>+</span> 应该动
            </button>
            <button onClick={() => setGuess("Reject")} type="button">
              <span>×</span> 不该动
            </button>
          </div>
        ) : (
          <div
            className="decision-result"
            data-decision={scenario.decision.toLowerCase()}
            aria-live="polite"
          >
            <div className="verdict-row">
              <span>{correct ? "✓ 判断正确" : "↯ 再想一下"}</span>
              <strong>{scenario.decision === "Animate" ? "应该动" : "不该动"}</strong>
            </div>
            <div className="reason-grid">
              <span>判断门槛</span>
              <strong>{scenario.purpose}</strong>
              <span>原因</span>
              <p>{scenario.reason}</p>
            </div>
            <button className="next-button" onClick={nextScenario} type="button">
              下一个情境 <span>→</span>
            </button>
          </div>
        )}
      </article>
    </div>
  );
}

export function AuditLab() {
  const severities = ["ALL", "HIGH", "MEDIUM", "LOW"] as const;
  const [filter, setFilter] = useState<(typeof severities)[number]>("ALL");
  const filtered = useMemo(
    () =>
      filter === "ALL"
        ? auditFindings
        : auditFindings.filter((finding) => finding.severity === filter),
    [filter],
  );
  const [selectedTitle, setSelectedTitle] = useState(auditFindings[0].title);
  const selected =
    auditFindings.find((finding) => finding.title === selectedTitle) ??
    filtered[0] ??
    auditFindings[0];

  return (
    <div className="audit-shell">
      <div className="audit-toolbar">
        <div>
          <span className="live-dot" />
          审查样例
        </div>
        <div className="severity-filter">
          {severities.map((severity) => (
            <button
              data-active={filter === severity}
              key={severity}
              onClick={() => setFilter(severity)}
              type="button"
            >
              {severity}
            </button>
          ))}
        </div>
      </div>

      <div className="audit-body">
        <div className="finding-list">
          {filtered.map((finding, index) => (
            <button
              data-active={selected.title === finding.title}
              key={finding.title}
              onClick={() => setSelectedTitle(finding.title)}
              type="button"
            >
              <span className={`severity-mark ${finding.severity.toLowerCase()}`}>
                {finding.severity}
              </span>
              <strong>{finding.title}</strong>
              <small>{finding.evidence}</small>
              <span className="finding-index">0{index + 1}</span>
            </button>
          ))}
        </div>

        <article className="plan-preview">
          <div className="plan-kicker">
            <span>可独立执行的方案</span>
            <span>{selected.severity}</span>
          </div>
          <h3>{selected.title}</h3>
          <div className="target-box">
            <span>目标状态</span>
            <strong>{selected.target}</strong>
          </div>
          <ol>
            {selected.plan.map((step) => (
              <li key={step}>
                <span />
                {step}
              </li>
            ))}
          </ol>
          <div className="scope-line">
            <span>范围边界</span>
            只改动效，不改组件 API 或产品流程。
          </div>
        </article>
      </div>
    </div>
  );
}

export function ReviewBench() {
  const { replayToken } = useLab();
  const [comparisonIndex, setComparisonIndex] = useState(0);
  const [after, setAfter] = useState(false);
  const [localReplay, setLocalReplay] = useState(0);
  const comparison = comparisons[comparisonIndex];

  function selectComparison(index: number) {
    setComparisonIndex(index);
    setAfter(false);
    setLocalReplay((value) => value + 1);
  }

  return (
    <div className="review-bench">
      <div className="comparison-tabs" role="tablist" aria-label="动效审查项目">
        {comparisons.map((item, index) => (
          <button
            aria-selected={comparisonIndex === index}
            data-active={comparisonIndex === index}
            key={item.id}
            onClick={() => selectComparison(index)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="review-workspace">
        <div className="review-stage">
          <div className="review-stage-bar">
            <span>{after ? "AFTER" : "BEFORE"}</span>
            <button
              aria-label="重播比较动画"
              onClick={() => setLocalReplay((value) => value + 1)}
              type="button"
            >
              ↻
            </button>
          </div>
          <div
            className={`review-scene review-${comparison.id}`}
            data-after={after}
            key={`${comparison.id}-${after}-${localReplay}-${replayToken}`}
          >
            <button className="review-trigger" type="button">
              触发
            </button>
            <div className="review-object">
              <span>动效表面</span>
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>

        <article className="review-notes">
          <span className="review-label">发现 0{comparisonIndex + 1}</span>
          <h3>{comparison.why}</h3>
          <div className="before-after-code">
            <button
              data-active={!after}
              onClick={() => setAfter(false)}
              type="button"
            >
              <span>调整前</span>
              <code>{comparison.before}</code>
            </button>
            <button
              data-active={after}
              onClick={() => setAfter(true)}
              type="button"
            >
              <span>调整后</span>
              <code>{comparison.after}</code>
            </button>
          </div>
          <div className="review-verdict" data-approved={after}>
            <span>{after ? "✓" : "×"}</span>
            <div>
              <small>结论</small>
              <strong>{after ? "通过" : "阻止发布"}</strong>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export function LibraryPicker() {
  const [selectedTask, setSelectedTask] = useState(libraryPicks[0].task);
  const selected =
    libraryPicks.find((item) => item.task === selectedTask) ?? libraryPicks[0];

  return (
    <div className="library-layout">
      <div className="task-cloud" aria-label="前端任务">
        {libraryPicks.map((item, index) => (
          <button
            data-active={item.task === selectedTask}
            key={item.task}
            onClick={() => setSelectedTask(item.task)}
            style={{ "--index": index } as CSSProperties}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.task}
          </button>
        ))}
      </div>

      <article className="library-result" aria-live="polite">
        <span className="library-kicker">一个明确答案</span>
        <small>适用于</small>
        <h3>{selected.task}</h3>
        <div className="library-arrow">↓</div>
        <strong>{selected.library}</strong>
        <p>{selected.reason}</p>
        <div className="library-rule">
          先检查现有技术栈，只推荐一个库；没有明确理由，不增加依赖。
        </div>
      </article>
    </div>
  );
}

export function PrototypePicker() {
  const variants = [
    {
      id: "quiet",
      name: "Quiet",
      axis: "最低动效",
      wins: "每天高频使用的专业工具",
      cost: "容易被忽略",
    },
    {
      id: "physical",
      name: "Physical",
      axis: "长按 + 触觉填充",
      wins: "危险且不可逆的操作",
      cost: "刻意变慢",
    },
    {
      id: "explicit",
      name: "Explicit",
      axis: "两阶段确认",
      wins: "必须解释操作后果",
      cost: "占用更多空间",
    },
  ] as const;
  const [active, setActive] = useState<(typeof variants)[number]["id"]>(
    "quiet",
  );
  const [armed, setArmed] = useState(false);
  const [holdDone, setHoldDone] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = variants.find((variant) => variant.id === active)!;

  function selectVariant(id: (typeof variants)[number]["id"]) {
    setActive(id);
    setArmed(false);
    setHoldDone(false);
  }

  function startHold() {
    setHoldDone(false);
    holdTimer.current = setTimeout(() => setHoldDone(true), 1600);
  }

  function stopHold() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
  }

  return (
    <div className="prototype-shell">
      <div className="variant-picker" role="tablist" aria-label="原型方向">
        {variants.map((variant, index) => (
          <button
            aria-selected={active === variant.id}
            data-active={active === variant.id}
            key={variant.id}
            onClick={() => selectVariant(variant.id)}
            role="tab"
            type="button"
          >
            <span>0{index + 1}</span>
            <strong>{variant.name}</strong>
            <small>{variant.axis}</small>
          </button>
        ))}
      </div>

      <div className="prototype-canvas">
        <div className="account-card">
          <div className="account-avatar">NL</div>
          <div>
            <strong>Northline Studio</strong>
            <span>14 位成员 · 专业版</span>
          </div>
          <span className="account-status">使用中</span>
        </div>

        <div className="variant-stage" data-variant={active}>
          {active === "quiet" && (
            <div className="quiet-confirm">
              <p>
                {armed
                  ? "删除 Northline Studio？此操作无法撤销。"
                  : "永久关闭这个工作区。"}
              </p>
              <div>
                {armed && (
                  <button onClick={() => setArmed(false)} type="button">
                    取消
                  </button>
                )}
                <button onClick={() => setArmed((value) => !value)} type="button">
                  {armed ? "立即删除" : "删除工作区"}
                </button>
              </div>
            </div>
          )}

          {active === "physical" && (
            <div className="physical-confirm">
              <span>长按确认 · 1.6 秒</span>
              <button
                data-done={holdDone}
                onPointerCancel={stopHold}
                onPointerDown={startHold}
                onPointerLeave={stopHold}
                onPointerUp={stopHold}
                type="button"
              >
                <i />
                <strong>{holdDone ? "工作区已清除" : "长按删除"}</strong>
              </button>
            </div>
          )}

          {active === "explicit" && (
            <div className="explicit-confirm">
              <span className="warning-sign">!</span>
              <div>
                <strong>删除工作区？</strong>
                <p>
                  所有项目、评论与共享链接都会被永久移除。
                </p>
              </div>
              <div className="explicit-actions">
                <button type="button">保留工作区</button>
                <button type="button">全部删除</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="variant-tradeoff">
        <div>
          <span>适用场景</span>
          <strong>{current.wins}</strong>
        </div>
        <div>
          <span>设计成本</span>
          <strong>{current.cost}</strong>
        </div>
      </div>
    </div>
  );
}
