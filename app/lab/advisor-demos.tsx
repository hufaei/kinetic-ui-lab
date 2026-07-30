"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import { useLab } from "./lab-context";
import { auditFindings, libraryPicks } from "./lab-data";

const opportunities = [
  {
    title: "Save-button press feedback",
    context: "A primary action used tens of times each day has no active state.",
    decision: "Animate",
    purpose: "Feedback",
    frequency: "Tens / day",
    reason:
      "A 140ms scale-down confirms the interface heard the press without delaying the action.",
  },
  {
    title: "First-run success moment",
    context: "A creator publishes their first project after a five-minute setup.",
    decision: "Animate",
    purpose: "Delight",
    frequency: "Rare",
    reason:
      "This is where the delight budget belongs: a single, emotional milestone with low repetition.",
  },
  {
    title: "Keyboard command palette",
    context: "Power users open and close the palette hundreds of times each day.",
    decision: "Reject",
    purpose: "Frequency gate",
    frequency: "100+ / day",
    reason:
      "Keyboard intent is already explicit. Any entrance animation becomes repeated latency.",
  },
  {
    title: "Decorative financial chart",
    context: "Live account data pulses and floats while the user compares values.",
    decision: "Reject",
    purpose: "Function gate",
    frequency: "Continuous",
    reason:
      "The data is being read and acted on. Decorative motion competes with the task.",
  },
] as const;

const comparisons = [
  {
    id: "easing",
    label: "EASING",
    before: "ease-in · 300ms",
    after: "strong ease-out · 180ms",
    why: "Respond immediately, then settle with control.",
  },
  {
    id: "scale",
    label: "SCALE",
    before: "scale(0)",
    after: "scale(0.95) + opacity",
    why: "Nothing in the physical world appears from nothing.",
  },
  {
    id: "origin",
    label: "ORIGIN",
    before: "center",
    after: "trigger anchor",
    why: "Spatial origin explains where the surface came from.",
  },
  {
    id: "properties",
    label: "PROPERTIES",
    before: "transition: all",
    after: "transform, opacity",
    why: "Name the properties and keep the work on the compositor.",
  },
  {
    id: "layout",
    label: "PERFORMANCE",
    before: "left: 120px",
    after: "translateX(120px)",
    why: "Move the layer instead of recalculating the page.",
  },
  {
    id: "reduced",
    label: "ACCESSIBILITY",
    before: "full travel",
    after: "short crossfade",
    why: "Keep comprehension while removing vestibular motion.",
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
        {["Frequency", "Purpose", "Speed", "Function"].map((step, stepIndex) => (
          <div key={step}>
            <span>0{stepIndex + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>

      <article className="decision-card">
        <div className="decision-topline">
          <span>SCENARIO 0{index + 1}</span>
          <span>{scenario.frequency}</span>
        </div>
        <h3>{scenario.title}</h3>
        <p>{scenario.context}</p>

        {!guess ? (
          <div className="decision-actions">
            <button onClick={() => setGuess("Animate")} type="button">
              <span>+</span> Animate
            </button>
            <button onClick={() => setGuess("Reject")} type="button">
              <span>×</span> Reject
            </button>
          </div>
        ) : (
          <div
            className="decision-result"
            data-decision={scenario.decision.toLowerCase()}
            aria-live="polite"
          >
            <div className="verdict-row">
              <span>{correct ? "✓ YOUR CALL" : "↯ RECONSIDER"}</span>
              <strong>{scenario.decision}</strong>
            </div>
            <div className="reason-grid">
              <span>GATE</span>
              <strong>{scenario.purpose}</strong>
              <span>WHY</span>
              <p>{scenario.reason}</p>
            </div>
            <button className="next-button" onClick={nextScenario} type="button">
              Next scenario <span>→</span>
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
          SAMPLE AUDIT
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
            <span>SELF-CONTAINED PLAN</span>
            <span>{selected.severity}</span>
          </div>
          <h3>{selected.title}</h3>
          <div className="target-box">
            <span>TARGET STATE</span>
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
            <span>SCOPE BOUNDARY</span>
            Motion only. No component API or product-flow changes.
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
              Trigger
            </button>
            <div className="review-object">
              <span>Motion surface</span>
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>

        <article className="review-notes">
          <span className="review-label">FINDING 0{comparisonIndex + 1}</span>
          <h3>{comparison.why}</h3>
          <div className="before-after-code">
            <button
              data-active={!after}
              onClick={() => setAfter(false)}
              type="button"
            >
              <span>BEFORE</span>
              <code>{comparison.before}</code>
            </button>
            <button
              data-active={after}
              onClick={() => setAfter(true)}
              type="button"
            >
              <span>AFTER</span>
              <code>{comparison.after}</code>
            </button>
          </div>
          <div className="review-verdict" data-approved={after}>
            <span>{after ? "✓" : "×"}</span>
            <div>
              <small>VERDICT</small>
              <strong>{after ? "APPROVE" : "BLOCK"}</strong>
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
        <span className="library-kicker">ONE CLEAR ANSWER</span>
        <small>For</small>
        <h3>{selected.task}</h3>
        <div className="library-arrow">↓</div>
        <strong>{selected.library}</strong>
        <p>{selected.reason}</p>
        <div className="library-rule">
          Check the existing stack first. Recommend one library. Avoid dependency
          churn without a reason.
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
      axis: "Lowest motion",
      wins: "A daily-use professional tool",
      cost: "Easy to miss",
    },
    {
      id: "physical",
      name: "Physical",
      axis: "Hold + tactile fill",
      wins: "A dangerous, irreversible action",
      cost: "Slower by design",
    },
    {
      id: "explicit",
      name: "Explicit",
      axis: "Two-stage clarity",
      wins: "The consequence needs explanation",
      cost: "Uses more space",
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
            <span>14 members · Pro plan</span>
          </div>
          <span className="account-status">ACTIVE</span>
        </div>

        <div className="variant-stage" data-variant={active}>
          {active === "quiet" && (
            <div className="quiet-confirm">
              <p>
                {armed
                  ? "Delete Northline Studio? This cannot be undone."
                  : "Close this workspace permanently."}
              </p>
              <div>
                {armed && (
                  <button onClick={() => setArmed(false)} type="button">
                    Cancel
                  </button>
                )}
                <button onClick={() => setArmed((value) => !value)} type="button">
                  {armed ? "Delete now" : "Delete workspace"}
                </button>
              </div>
            </div>
          )}

          {active === "physical" && (
            <div className="physical-confirm">
              <span>PRESS AND HOLD · 1.6 SECONDS</span>
              <button
                data-done={holdDone}
                onPointerCancel={stopHold}
                onPointerDown={startHold}
                onPointerLeave={stopHold}
                onPointerUp={stopHold}
                type="button"
              >
                <i />
                <strong>{holdDone ? "Workspace cleared" : "Hold to delete"}</strong>
              </button>
            </div>
          )}

          {active === "explicit" && (
            <div className="explicit-confirm">
              <span className="warning-sign">!</span>
              <div>
                <strong>Delete workspace?</strong>
                <p>
                  All projects, comments, and shared links will be permanently
                  removed.
                </p>
              </div>
              <div className="explicit-actions">
                <button type="button">Keep workspace</button>
                <button type="button">Delete everything</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="variant-tradeoff">
        <div>
          <span>WHEN IT WINS</span>
          <strong>{current.wins}</strong>
        </div>
        <div>
          <span>ITS COST</span>
          <strong>{current.cost}</strong>
        </div>
      </div>
    </div>
  );
}
