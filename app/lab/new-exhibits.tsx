"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useLab } from "./lab-context";

const islandStates = [
  { id: "notice", label: "通知", title: "设计评审", detail: "3 条新反馈", icon: "●" },
  { id: "music", label: "音乐", title: "Night Drive", detail: "02:18 / 04:06", icon: "▶" },
  { id: "task", label: "任务", title: "正在导出", detail: "72% · 约 8 秒", icon: "↗" },
] as const;

function ExhibitHeading({ number, title, term }: { number: string; title: string; term: string }) {
  return (
    <header className="exhibit-heading">
      <span>{number}</span>
      <div><h3>{title}</h3><small>{term}</small></div>
    </header>
  );
}

function MorphingIsland() {
  const [active, setActive] = useState(0);
  const state = islandStates[active];
  return (
    <article className="new-exhibit morph-exhibit">
      <ExhibitHeading number="09" term="MORPH · CONTINUITY TRANSITION" title="形态岛" />
      <div className="morph-stage">
        <div className="morph-island" data-state={state.id}>
          <i>{state.icon}</i><div><strong>{state.title}</strong><span>{state.detail}</span></div>
        </div>
      </div>
      <div className="exhibit-tabs" aria-label="形态岛状态">
        {islandStates.map((item, index) => (
          <button data-active={active === index} key={item.id} onClick={() => setActive(index)} type="button">{item.label}</button>
        ))}
      </div>
    </article>
  );
}

const dockItems = ["⌁", "◫", "✦", "◎", "↗", "◒", "＋"];

function MagneticDock() {
  const [pointerX, setPointerX] = useState<number | null>(null);
  return (
    <article className="new-exhibit dock-exhibit">
      <ExhibitHeading number="10" term="PROXIMITY FEEDBACK · FITTS'S LAW" title="磁性停靠栏" />
      <p>移动或滑动指针，观察距离如何改变强调程度。</p>
      <div
        className="magnetic-dock"
        onPointerLeave={() => setPointerX(null)}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPointerX(event.clientX - rect.left);
        }}
      >
        {dockItems.map((item, index) => {
          const center = 34 + index * 58;
          const distance = pointerX === null ? 180 : Math.abs(pointerX - center);
          const scale = 1 + Math.max(0, 1 - distance / 115) * .55;
          const lift = Math.max(0, 1 - distance / 115) * -14;
          return <button key={`${item}-${index}`} style={{ transform: `translateY(${lift}px) scale(${scale})` }} type="button">{item}</button>;
        })}
      </div>
    </article>
  );
}

function rubberband(value: number, dimension: number, constant = .55) {
  return (value * dimension * constant) / (dimension + constant * Math.abs(value));
}

function GestureSheet() {
  const { reducedMotion } = useLab();
  const [position, setPosition] = useState(186);
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startY: 0, startPosition: 0, lastY: 0, lastTime: 0, velocity: 0 });

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { startY: event.clientY, startPosition: position, lastY: event.clientY, lastTime: performance.now(), velocity: 0 };
    setDragging(true);
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    const now = performance.now();
    const delta = event.clientY - drag.current.startY;
    if (Math.abs(delta) < 10) return;
    let next = drag.current.startPosition + delta;
    if (next < 18) next = 18 + rubberband(next - 18, 270);
    if (next > 230) next = 230 + rubberband(next - 230, 270);
    drag.current.velocity = (event.clientY - drag.current.lastY) / Math.max(1, now - drag.current.lastTime);
    drag.current.lastY = event.clientY;
    drag.current.lastTime = now;
    setPosition(next);
  }

  function pointerUp() {
    setDragging(false);
    const projected = position + drag.current.velocity * 170;
    const snaps = [18, 112, 230];
    setPosition(snaps.reduce((best, snap) => Math.abs(snap - projected) < Math.abs(best - projected) ? snap : best));
  }

  return (
    <article className="new-exhibit sheet-exhibit">
      <ExhibitHeading number="11" term="RUBBER-BANDING · MOMENTUM · SPRING" title="手势抽屉" />
      <div className="gesture-sheet-stage">
        <div
          className="gesture-demo-sheet"
          data-dragging={dragging}
          onPointerCancel={pointerUp}
          onPointerDown={pointerDown}
          onPointerMove={pointerMove}
          onPointerUp={pointerUp}
          style={{ transform: `translateY(${reducedMotion ? 112 : position}px)` }}
        >
          <i /><span>拖动这里</span><strong>把手势交给物理</strong><p>快速甩动或慢慢拖拽，落点会由速度和位置共同决定。</p>
        </div>
      </div>
    </article>
  );
}

function SpotlightLens() {
  const [point, setPoint] = useState({ x: 58, y: 42 });
  function move(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPoint({
      x: Math.max(6, Math.min(94, ((event.clientX - rect.left) / rect.width) * 100)),
      y: Math.max(10, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100)),
    });
  }
  return (
    <article className="new-exhibit lens-exhibit">
      <ExhibitHeading number="12" term="MASK · DIRECT MANIPULATION" title="聚光镜" />
      <p>拖动光圈，揭开同一界面的另一层视觉语言。</p>
      <div className="lens-stage" onPointerDown={move} onPointerMove={(event) => { if (event.buttons) move(event); }}>
        <div className="lens-base"><span>UTILITY</span><strong>清晰的信息结构</strong><button type="button">查看项目</button></div>
        <div className="lens-reveal" style={{ "--lens-x": `${point.x}%`, "--lens-y": `${point.y}%` } as CSSProperties}>
          <span>EXPRESSION</span><strong>有态度的视觉语言</strong><button type="button">打开实验</button>
        </div>
        <i className="lens-ring" style={{ left: `${point.x}%`, top: `${point.y}%` }} />
      </div>
    </article>
  );
}

export function NewExhibits() {
  return <div className="new-exhibits-grid"><MorphingIsland /><MagneticDock /><GestureSheet /><SpotlightLens /></div>;
}
