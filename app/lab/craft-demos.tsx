"use client";

import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useLab } from "./lab-context";
import { vocabularyExamples } from "./lab-data";

type PointSample = { x: number; y: number; time: number };
type Position = { x: number; y: number };

function projectVelocity(samples: PointSample[]) {
  if (samples.length < 2) return { x: 0, y: 0 };
  const first = samples[0];
  const last = samples[samples.length - 1];
  const elapsed = Math.max(last.time - first.time, 16);

  return {
    x: ((last.x - first.x) / elapsed) * 1000,
    y: ((last.y - first.y) / elapsed) * 1000,
  };
}

function rubberband(distance: number, dimension: number, constant = 0.55) {
  return (
    (distance * dimension * constant) /
    (dimension + constant * Math.abs(distance))
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function VocabularyVisual({
  demo,
  animationKey,
}: {
  demo: "rubber" | "stagger" | "shared" | "ticker";
  animationKey: string;
}) {
  if (demo === "rubber") {
    return (
      <div className="vocab-visual rubber-visual" key={animationKey}>
        <span className="edge-label">BOUNDARY</span>
        <div className="rubber-line" />
        <div className="rubber-orb">↔</div>
      </div>
    );
  }

  if (demo === "stagger") {
    return (
      <div className="vocab-visual stagger-visual" key={animationKey}>
        {["Purpose", "Timing", "Origin", "Restraint"].map((item) => (
          <div className="stagger-row" key={item}>
            <span />
            {item}
          </div>
        ))}
      </div>
    );
  }

  if (demo === "shared") {
    return (
      <div className="vocab-visual shared-visual" key={animationKey}>
        <div className="shared-thumb">A</div>
        <div className="shared-card">
          <span>A</span>
          <div>
            <strong>One object</strong>
            <small>Two spatial states</small>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vocab-visual ticker-visual" key={animationKey}>
      <span className="currency">¥</span>
      <span className="ticker-digits">12,480</span>
      <span className="ticker-delta">+18%</span>
    </div>
  );
}

export function VocabularyLab() {
  const { replayToken } = useLab();
  const [selected, setSelected] = useState(0);
  const [localReplay, setLocalReplay] = useState(0);
  const example = vocabularyExamples[selected];

  function choose(index: number) {
    setSelected(index);
    setLocalReplay((value) => value + 1);
  }

  return (
    <div className="split-demo vocabulary-lab">
      <div className="prompt-list" aria-label="模糊描述">
        {vocabularyExamples.map((item, index) => (
          <button
            className="prompt-button"
            data-active={selected === index}
            key={item.term}
            onClick={() => choose(index)}
            type="button"
          >
            <span>0{index + 1}</span>
            {item.prompt}
          </button>
        ))}
      </div>

      <div className="result-stage" aria-live="polite">
        <div className="result-meta">
          <span>PRECISE TERM</span>
          <button
            className="icon-button"
            onClick={() => setLocalReplay((value) => value + 1)}
            type="button"
            aria-label="重播当前术语示例"
          >
            ↻
          </button>
        </div>
        <VocabularyVisual
          animationKey={`${selected}-${localReplay}-${replayToken}`}
          demo={example.demo}
        />
        <h3>{example.term}</h3>
        <p>{example.explanation}</p>
      </div>
    </div>
  );
}

export function MicroInteractionLab() {
  const { replayToken } = useLab();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [tooltip, setTooltip] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [listReplay, setListReplay] = useState(0);
  const [holdState, setHoldState] = useState<"idle" | "holding" | "done">(
    "idle",
  );
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function beginHold() {
    if (holdState === "done") return;
    setHoldState("holding");
    holdTimer.current = setTimeout(() => setHoldState("done"), 1600);
  }

  function endHold() {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    setHoldState((state) => (state === "done" ? "done" : "idle"));
  }

  function holdKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      beginHold();
    }
  }

  function holdKeyUp(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === " " || event.key === "Enter") endHold();
  }

  return (
    <div className="micro-grid">
      <article className="micro-card">
        <div className="micro-heading">
          <span>01</span>
          <strong>PRESS FEEDBACK</strong>
        </div>
        <button className="press-demo-button" type="button">
          Press me <span>↗</span>
        </button>
        <p>scale(0.97) · 140ms ease-out</p>
      </article>

      <article className="micro-card popover-card">
        <div className="micro-heading">
          <span>02</span>
          <strong>ORIGIN AWARE</strong>
        </div>
        <div className="popover-wrap">
          <button
            aria-expanded={popoverOpen}
            className="anchor-button"
            onClick={() => setPopoverOpen((value) => !value)}
            type="button"
          >
            New layer <span>+</span>
          </button>
          <div className="demo-popover" data-open={popoverOpen}>
            <strong>Grows from here.</strong>
            <span>The trigger defines the origin.</span>
          </div>
        </div>
        <p>scale(0.95) · anchored transform-origin</p>
      </article>

      <article className="micro-card">
        <div className="micro-heading">
          <span>03</span>
          <strong>TOOLTIP SEQUENCE</strong>
        </div>
        <div className="tooltip-row">
          {["Move", "Share", "Archive"].map((item) => (
            <div className="tooltip-anchor" key={item}>
              <button
                aria-label={item}
                onBlur={() => setTooltip(null)}
                onFocus={() => setTooltip(item)}
                onMouseEnter={() => setTooltip(item)}
                onMouseLeave={() => setTooltip(null)}
                type="button"
              >
                {item === "Move" ? "↗" : item === "Share" ? "⌁" : "□"}
              </button>
              <span className="demo-tooltip" data-open={tooltip === item}>
                {item}
              </span>
            </div>
          ))}
        </div>
        <p>First hover waits; adjacent intent responds</p>
      </article>

      <article className="micro-card toast-card">
        <div className="micro-heading">
          <span>04</span>
          <strong>INTERRUPTIBLE TOAST</strong>
        </div>
        <button
          className="line-button"
          onClick={() => setToastVisible(true)}
          type="button"
        >
          Send update
        </button>
        <div className="demo-toast" data-visible={toastVisible}>
          <span className="toast-dot">✓</span>
          <div>
            <strong>Changes published</strong>
            <small>Just now</small>
          </div>
          <button
            aria-label="关闭通知"
            onClick={() => setToastVisible(false)}
            type="button"
          >
            ×
          </button>
        </div>
        <p>Transitions retarget; keyframes restart</p>
      </article>

      <article className="micro-card">
        <div className="micro-heading">
          <span>05</span>
          <strong>STAGGER</strong>
        </div>
        <div
          className="mini-list"
          key={`${listReplay}-${replayToken}`}
          aria-live="polite"
        >
          {["Motion audit", "Review pass", "Ship decision"].map((item) => (
            <div className="mini-list-row" key={item}>
              <span />
              {item}
              <small>READY</small>
            </div>
          ))}
        </div>
        <button
          className="text-button"
          onClick={() => setListReplay((value) => value + 1)}
          type="button"
        >
          Replay 45ms cascade ↻
        </button>
      </article>

      <article className="micro-card hold-card">
        <div className="micro-heading">
          <span>06</span>
          <strong>DELIBERATE ACTION</strong>
        </div>
        <button
          className="hold-button"
          data-state={holdState}
          onBlur={endHold}
          onKeyDown={holdKeyDown}
          onKeyUp={holdKeyUp}
          onPointerCancel={endHold}
          onPointerDown={beginHold}
          onPointerLeave={endHold}
          onPointerUp={endHold}
          type="button"
        >
          <span className="hold-fill" />
          <span className="hold-label">
            {holdState === "done" ? "Confirmed" : "Hold to clear"}
          </span>
        </button>
        <button
          className="text-button"
          onClick={() => setHoldState("idle")}
          type="button"
        >
          Reset
        </button>
        <p>1.6s intent · 180ms release</p>
      </article>
    </div>
  );
}

function DraggableCard() {
  const { reducedMotion } = useLab();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const samples = useRef<PointSample[]>([]);
  const origin = useRef({ pointerX: 0, pointerY: 0, x: 0, y: 0 });
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  function readPresentationValue() {
    const card = cardRef.current;
    if (!card) return position;
    const transform = getComputedStyle(card).transform;
    if (transform === "none") return position;
    const matrix = new DOMMatrixReadOnly(transform);
    return { x: matrix.m41, y: matrix.m42 };
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (dragging) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const live = readPresentationValue();
    setPosition(live);
    setDragging(true);
    origin.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: live.x,
      y: live.y,
    };
    samples.current = [
      { x: event.clientX, y: event.clientY, time: performance.now() },
    ];
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging || !stageRef.current || !cardRef.current) return;

    const stage = stageRef.current.getBoundingClientRect();
    const card = cardRef.current.getBoundingClientRect();
    const boundX = Math.max((stage.width - card.width) / 2 - 18, 20);
    const boundY = Math.max((stage.height - card.height) / 2 - 18, 20);
    const rawX =
      origin.current.x + event.clientX - origin.current.pointerX;
    const rawY =
      origin.current.y + event.clientY - origin.current.pointerY;

    const nextX =
      rawX < -boundX
        ? -boundX + rubberband(rawX + boundX, 90)
        : rawX > boundX
          ? boundX + rubberband(rawX - boundX, 90)
          : rawX;
    const nextY =
      rawY < -boundY
        ? -boundY + rubberband(rawY + boundY, 90)
        : rawY > boundY
          ? boundY + rubberband(rawY - boundY, 90)
          : rawY;

    setPosition({ x: nextX, y: nextY });
    samples.current = [
      ...samples.current.slice(-4),
      { x: event.clientX, y: event.clientY, time: performance.now() },
    ];
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging || !stageRef.current || !cardRef.current) return;
    const velocity = projectVelocity(samples.current);
    const stage = stageRef.current.getBoundingClientRect();
    const card = cardRef.current.getBoundingClientRect();
    const boundX = Math.max((stage.width - card.width) / 2 - 24, 30);
    const boundY = Math.max((stage.height - card.height) / 2 - 24, 30);
    const projectedX = position.x + velocity.x * 0.14;
    const projectedY = position.y + velocity.y * 0.14;
    const target = reducedMotion
      ? { x: 0, y: 0 }
      : {
          x: (projectedX >= 0 ? 1 : -1) * boundX * 0.58,
          y: (projectedY >= 0 ? 1 : -1) * boundY * 0.5,
        };

    setDragging(false);
    setPosition(target);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  const style = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
  } as CSSProperties;

  return (
    <div className="drag-stage" ref={stageRef}>
      <span className="stage-corner corner-a">A</span>
      <span className="stage-corner corner-b">B</span>
      <span className="stage-corner corner-c">C</span>
      <span className="stage-corner corner-d">D</span>
      <div
        className="draggable-card"
        data-dragging={dragging}
        onPointerCancel={onPointerUp}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        ref={cardRef}
        style={style}
      >
        <div className="drag-card-top">
          <span>LIVE OBJECT</span>
          <strong>03</strong>
        </div>
        <div className="drag-disc">↗</div>
        <strong>Grab anywhere.</strong>
        <small>Throw it. Catch it mid-flight.</small>
      </div>
    </div>
  );
}

function BottomSheetDemo() {
  const { reducedMotion } = useLab();
  const sheetRef = useRef<HTMLDivElement>(null);
  const samples = useRef<PointSample[]>([]);
  const start = useRef({ pointerY: 0, y: 92 });
  const [y, setY] = useState(92);
  const [dragging, setDragging] = useState(false);
  const snapPoints = [0, 92, 205];

  function readY() {
    const sheet = sheetRef.current;
    if (!sheet) return y;
    const transform = getComputedStyle(sheet).transform;
    if (transform === "none") return y;
    return new DOMMatrixReadOnly(transform).m42;
  }

  function onPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    const liveY = readY();
    setY(liveY);
    setDragging(true);
    start.current = { pointerY: event.clientY, y: liveY };
    samples.current = [
      { x: 0, y: event.clientY, time: performance.now() },
    ];
  }

  function onPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!dragging) return;
    const raw = start.current.y + event.clientY - start.current.pointerY;
    const next =
      raw < 0
        ? rubberband(raw, 90)
        : raw > 205
          ? 205 + rubberband(raw - 205, 90)
          : raw;
    setY(next);
    samples.current = [
      ...samples.current.slice(-4),
      { x: 0, y: event.clientY, time: performance.now() },
    ];
  }

  function onPointerUp(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!dragging) return;
    const velocity = projectVelocity(samples.current).y;
    const projected = clamp(y + velocity * 0.12, 0, 205);
    const nearest = snapPoints.reduce((best, point) =>
      Math.abs(point - projected) < Math.abs(best - projected) ? point : best,
    );
    setDragging(false);
    setY(reducedMotion ? nearest : nearest);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <div className="sheet-stage">
      <div className="mock-mobile-bar">
        <span />
        <span />
        <span />
      </div>
      <div
        className="demo-sheet"
        data-dragging={dragging}
        ref={sheetRef}
        style={{ transform: `translate3d(0, ${y}px, 0)` }}
      >
        <button
          aria-label="拖动底部面板"
          className="sheet-handle"
          onPointerCancel={onPointerUp}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          type="button"
        >
          <span />
        </button>
        <div className="sheet-copy">
          <span className="status-pill">3 SNAP POINTS</span>
          <h4>Motion follows intent.</h4>
          <p>Position chooses the nearest state. Velocity can carry it further.</p>
        </div>
        <div className="sheet-items">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export function PhysicsLab() {
  return (
    <div className="physics-grid">
      <article className="physics-card physics-main">
        <div className="physics-label">
          <span>DIRECT MANIPULATION</span>
          <small>1:1 tracking · velocity handoff · soft bounds</small>
        </div>
        <DraggableCard />
      </article>
      <article className="physics-card">
        <div className="physics-label">
          <span>INTERRUPTIBLE SHEET</span>
          <small>Grab the handle while it settles</small>
        </div>
        <BottomSheetDemo />
      </article>
      <article className="material-card">
        <div className="material-orb orb-one" />
        <div className="material-orb orb-two" />
        <div className="glass-toolbar">
          <strong>Material encodes hierarchy</strong>
          <span>Blur · saturation · bright edge</span>
          <button type="button">Focus mode</button>
        </div>
      </article>
    </div>
  );
}
