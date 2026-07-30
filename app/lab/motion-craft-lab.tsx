"use client";

import type { ReactNode } from "react";
import {
  AuditLab,
  LibraryPicker,
  OpportunityGate,
  PrototypePicker,
  ReviewBench,
} from "./advisor-demos";
import {
  MicroInteractionLab,
  PhysicsLab,
  VocabularyLab,
} from "./craft-demos";
import { LabProvider, useLab } from "./lab-context";
import { skillSections, type SkillSection } from "./lab-data";

function SectionFrame({
  section,
  children,
}: {
  section: SkillSection;
  children: ReactNode;
}) {
  return (
    <section
      className="lab-section"
      data-accent={section.accent}
      id={section.id}
    >
      <header className="section-heading">
        <div className="section-number">{section.number}</div>
        <div className="section-title">
          <span>{section.eyebrow}</span>
          <h2>{section.name}</h2>
        </div>
        <p>{section.description}</p>
      </header>
      <div className="section-body">{children}</div>
    </section>
  );
}

function SiteMark() {
  return (
    <a className="site-mark" href="#top" aria-label="返回页面顶部">
      <span>K</span>
      <span>I</span>
      <span>L</span>
    </a>
  );
}

function RouteSwitcher({ current = "motion" }: { current?: "motion" | "styles" }) {
  return (
    <div className="route-switcher" aria-label="实验室页面">
      <a data-active={current === "motion"} href="/">
        Motion Lab
      </a>
      <a data-active={current === "styles"} href="/style-atlas">
        Style Atlas
      </a>
    </div>
  );
}

function ControlBar() {
  const { reducedMotion, replayAll, setReducedMotion } = useLab();

  return (
    <div className="global-controls">
      <button className="replay-control" onClick={replayAll} type="button">
        <span>↻</span>
        Replay all
      </button>
      <label className="motion-toggle">
        <input
          checked={reducedMotion}
          onChange={(event) => setReducedMotion(event.target.checked)}
          type="checkbox"
        />
        <span className="toggle-track">
          <i />
        </span>
        <span>Gentle motion</span>
      </label>
      <div className="viewport-label" aria-label="响应式视口" />
    </div>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="pulse-dot" />
          INTERFACE BEHAVIOR PLAYGROUND
        </div>
        <h1>
          KINETIC
          <span>UI</span>
        </h1>
        <p>
          一座可操作的动态界面实验室。研究反馈、位移、弹簧、状态变化与那些让产品
          “感觉正确”的隐形细节。
        </p>
        <div className="gentle-explainer">
          <span>GENTLE MOTION</span>
          柔和动效会减少大幅位移、旋转与弹跳，同时保留淡入、颜色和必要反馈。
        </div>
        <div className="hero-actions">
          <a className="hero-primary" href="#vocabulary">
            Enter the lab <span>↓</span>
          </a>
          <span className="hero-note">
            <strong>08</strong>
            LIVE EXPERIMENTS
          </span>
        </div>
      </div>

      <div className="hero-instrument" aria-hidden="true">
        <div className="instrument-ring ring-one" />
        <div className="instrument-ring ring-two" />
        <div className="instrument-axis axis-x" />
        <div className="instrument-axis axis-y" />
        <div className="instrument-core">
          <span>PLAY</span>
          <strong>60</strong>
          <small>FPS</small>
        </div>
        <div className="orbit-chip chip-a">EASE</div>
        <div className="orbit-chip chip-b">SPRING</div>
        <div className="orbit-chip chip-c">ORIGIN</div>
      </div>

      <div className="hero-footer">
        <div>
          <span>PHILOSOPHY</span>
          <strong>Purpose before decoration.</strong>
        </div>
        <div>
          <span>DEFAULT</span>
          <strong>Fast response. Quiet finish.</strong>
        </div>
        <div>
          <span>ACCESSIBILITY</span>
          <strong>Motion adapts, feedback remains.</strong>
        </div>
      </div>
    </header>
  );
}

function AtlasInvite() {
  const previews = [
    ["01", "Glassmorphism", "Blur · transparency · bright edge"],
    ["02", "Soft UI", "Paired shadows · quiet relief"],
    ["03", "Neo-brutalism", "Hard outline · offset shadow"],
    ["04", "Editorial", "Type scale · grid · negative space"],
  ];

  return (
    <section className="skill-map atlas-invite" id="style-atlas-invite">
      <div className="map-heading">
        <span>BEYOND MOTION</span>
        <h2>Give the surface<br />a visual language.</h2>
      </div>
      <div className="map-grid">
        {previews.map(([number, name, recipe]) => (
          <div key={name}>
            <span>{number}</span>
            <strong>{name}</strong>
            <code>{recipe}</code>
          </div>
        ))}
      </div>
      <a className="atlas-cta" href="/style-atlas">
        Open Visual Style Atlas
        <span>10 styles · live sliders · copy-ready →</span>
      </a>
      <div className="closing-line">
        <SiteMark />
        <p>
          Good interfaces have behavior.
          <br />
          Great ones have a point of view.
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </section>
  );
}

function LabContents() {
  const { reducedMotion } = useLab();

  return (
    <div className="site-shell" data-reduced-motion={reducedMotion}>
      <div className="topbar">
        <SiteMark />
        <RouteSwitcher current="motion" />
        <nav aria-label="实验室分区">
          {skillSections.map((section) => (
            <a href={`#${section.id}`} key={section.id}>
              <span>{section.number}</span>
              {section.name}
            </a>
          ))}
        </nav>
        <ControlBar />
      </div>

      <Hero />

      <main>
        <SectionFrame section={skillSections[0]}>
          <VocabularyLab />
        </SectionFrame>
        <SectionFrame section={skillSections[1]}>
          <MicroInteractionLab />
        </SectionFrame>
        <SectionFrame section={skillSections[2]}>
          <PhysicsLab />
        </SectionFrame>
        <SectionFrame section={skillSections[3]}>
          <OpportunityGate />
        </SectionFrame>
        <SectionFrame section={skillSections[4]}>
          <AuditLab />
        </SectionFrame>
        <SectionFrame section={skillSections[5]}>
          <ReviewBench />
        </SectionFrame>
        <SectionFrame section={skillSections[6]}>
          <LibraryPicker />
        </SectionFrame>
        <SectionFrame section={skillSections[7]}>
          <PrototypePicker />
        </SectionFrame>
      </main>

      <AtlasInvite />
    </div>
  );
}

export function MotionCraftLab() {
  return (
    <LabProvider>
      <LabContents />
    </LabProvider>
  );
}
