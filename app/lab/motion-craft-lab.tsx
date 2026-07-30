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
      <span>M</span>
      <span>C</span>
      <span>L</span>
    </a>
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
        <span>Reduced motion</span>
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
          DESIGN ENGINEERING FIELD GUIDE
        </div>
        <h1>
          MOTION
          <span>CRAFT</span>
          LAB
        </h1>
        <p>
          八个 skill，一座可操作的界面动效实验室。不是为了“更炫”，而是让每一次反馈、
          位移和状态变化都有理由。
        </p>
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

function SkillMap() {
  const routes = [
    ["Name an effect", "animation-vocabulary"],
    ["Design fluid behavior", "apple-design"],
    ["Polish a component", "emil-design-eng"],
    ["Find missing motion", "find-animation-opportunities"],
    ["Audit a whole project", "improve-animations"],
    ["Review a specific diff", "review-animations"],
    ["Choose a dependency", "pick-ui-library"],
    ["Explore directions", "prototype"],
  ];

  return (
    <section className="skill-map" id="skill-map">
      <div className="map-heading">
        <span>WHERE DO I START?</span>
        <h2>Pick the question.<br />The skill follows.</h2>
      </div>
      <div className="map-grid">
        {routes.map(([question, skill], index) => (
          <div key={skill}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{question}</strong>
            <code>{skill}</code>
          </div>
        ))}
      </div>
      <div className="closing-line">
        <SiteMark />
        <p>
          Good motion is not noticed as motion.
          <br />
          It is noticed as confidence.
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
        <nav aria-label="Skill sections">
          {skillSections.map((section) => (
            <a href={`#${section.id}`} key={section.id}>
              <span>{section.number}</span>
              {section.name.replace("-animations", "")}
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

      <SkillMap />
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
