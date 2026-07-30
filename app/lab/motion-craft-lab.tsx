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
import { NewExhibits } from "./new-exhibits";
import { sitePath } from "../site-paths";

function ActFrame({
  id,
  number,
  title,
  english,
  description,
  children,
}: {
  id: string;
  number: string;
  title: string;
  english: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="curated-act" id={id}>
      <header className="curated-act-heading">
        <span>{number}</span>
        <div>
          <h2>{title}</h2>
          <strong>{english}</strong>
        </div>
        <p>{description}</p>
      </header>
      <div className="curated-act-body">{children}</div>
    </section>
  );
}

function CuratedModule({
  section,
  children,
  featured = false,
}: {
  section: SkillSection;
  children: ReactNode;
  featured?: boolean;
}) {
  return (
    <article className="curated-module" data-featured={featured}>
      <header>
        <span>{section.number}</span>
        <div>
          <h3>{section.eyebrow.split("·")[0].trim()}</h3>
          <small>{section.name}</small>
        </div>
      </header>
      <div className="section-body">{children}</div>
    </article>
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
      <a data-active={current === "motion"} href={sitePath("/")}>
        Motion Lab
      </a>
      <a data-active={current === "styles"} href={sitePath("/style-atlas")}>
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
        重播全部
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
        <span>柔和动效</span>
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
          亲手触碰动效、物理手感与视觉语言，理解界面为什么会“感觉正确”。
        </p>
        <div className="hero-actions">
          <a className="hero-primary" href="#feel">
            <strong>进入实验室</strong>
            <span>↓</span>
            <i>12</i>
            <small aria-hidden="true" />
          </a>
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

    </header>
  );
}

function AtlasInvite() {
  return (
    <section className="skill-map atlas-invite" id="style-atlas-invite">
      <div className="map-heading">
        <span>继续探索 / BEYOND MOTION</span>
        <h2>让界面拥有自己的视觉语言。</h2>
      </div>
      <a className="atlas-cta" href={sitePath("/style-atlas")}>
        打开视觉样式图鉴
        <span>10 种样式 · 实时参数 · 一键复制 →</span>
      </a>
      <div className="closing-line">
        <SiteMark />
        <p>
          好界面拥有行为。
          <br />
          好设计拥有立场。
        </p>
        <a href="#top">返回顶部 ↑</a>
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
          <a href="#feel"><span>01</span>感受</a>
          <a href="#judge"><span>02</span>判断</a>
          <a href="#build"><span>03</span>构建</a>
          <a href="#new-encounters"><span>04</span>新体验</a>
        </nav>
        <ControlBar />
      </div>

      <Hero />

      <main>
        <ActFrame description="从准确命名到直接操控，先用手感理解界面。" english="FEEL THE INTERFACE" id="feel" number="01" title="感受界面">
          <CuratedModule featured section={skillSections[0]}><VocabularyLab /></CuratedModule>
          <CuratedModule featured section={skillSections[1]}><MicroInteractionLab /></CuratedModule>
          <CuratedModule featured section={skillSections[2]}><PhysicsLab /></CuratedModule>
        </ActFrame>
        <ActFrame description="判断何时该动、哪里有问题，以及怎样达到可交付标准。" english="JUDGE THE MOTION" id="judge" number="02" title="判断动效">
          <CuratedModule section={skillSections[3]}><OpportunityGate /></CuratedModule>
          <CuratedModule section={skillSections[4]}><AuditLab /></CuratedModule>
          <CuratedModule featured section={skillSections[5]}><ReviewBench /></CuratedModule>
        </ActFrame>
        <ActFrame description="选择合适工具，再探索真正不同的设计方向。" english="BUILD A DIRECTION" id="build" number="03" title="构建设计">
          <CuratedModule section={skillSections[6]}><LibraryPicker /></CuratedModule>
          <CuratedModule featured section={skillSections[7]}><PrototypePicker /></CuratedModule>
        </ActFrame>
        <ActFrame description="四个可以直接触摸、拖动和改变状态的新展品。" english="NEW ENCOUNTERS" id="new-encounters" number="04" title="新体验">
          <NewExhibits />
        </ActFrame>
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
