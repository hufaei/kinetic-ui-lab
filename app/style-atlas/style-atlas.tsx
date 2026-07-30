"use client";

import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  generateComponentCode,
  generateCssCode,
  stylePresets,
  styleTerms,
  type StyleCategory,
  type StyleParameters,
  type StylePreset,
  type StyleTerm,
} from "./style-data";

type SliderDefinition = {
  key: keyof StyleParameters;
  label: string;
  min: number;
  max: number;
  unit: string;
};

const universalSliders: SliderDefinition[] = [
  { key: "radius", label: "Corner radius", min: 0, max: 40, unit: "px" },
  { key: "opacity", label: "Surface opacity", min: 20, max: 100, unit: "%" },
  { key: "borderWidth", label: "Border width", min: 0, max: 6, unit: "px" },
  { key: "shadowDepth", label: "Shadow depth", min: 0, max: 40, unit: "px" },
  { key: "saturation", label: "Saturation", min: 50, max: 180, unit: "%" },
  { key: "contrast", label: "Contrast", min: 70, max: 140, unit: "%" },
];

const conditionalSliders: Record<string, SliderDefinition[]> = {
  glass: [
    { key: "blur", label: "Backdrop blur", min: 0, max: 40, unit: "px" },
    { key: "highlight", label: "Highlight", min: 0, max: 100, unit: "%" },
  ],
  liquid: [
    { key: "blur", label: "Backdrop blur", min: 0, max: 40, unit: "px" },
    { key: "highlight", label: "Refraction highlight", min: 0, max: 100, unit: "%" },
  ],
  neumorphism: [
    { key: "direction", label: "Light direction", min: -180, max: 180, unit: "°" },
    { key: "inset", label: "Relief amount", min: 0, max: 24, unit: "px" },
  ],
  clay: [
    { key: "inflation", label: "Inflation", min: 0, max: 24, unit: "px" },
  ],
  brutal: [
    { key: "hardOffset", label: "Hard shadow offset", min: 0, max: 20, unit: "px" },
  ],
  aurora: [
    { key: "blur", label: "Color blur", min: 0, max: 40, unit: "px" },
    { key: "glowSpread", label: "Glow spread", min: 20, max: 140, unit: "%" },
  ],
  grain: [
    { key: "noise", label: "Noise opacity", min: 0, max: 30, unit: "%" },
    { key: "typeScale", label: "Type scale", min: 80, max: 160, unit: "%" },
  ],
  editorial: [
    { key: "typeScale", label: "Type scale", min: 80, max: 160, unit: "%" },
  ],
};

const categories: Array<{ id: "all" | StyleCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "material", label: "Material" },
  { id: "graphic", label: "Graphic" },
  { id: "layout", label: "Layout" },
  { id: "texture", label: "Texture" },
];

function SiteMark() {
  return (
    <a className="atlas-mark" href="/" aria-label="返回 Kinetic UI Lab">
      <span>K</span>
      <span>I</span>
      <span>L</span>
    </a>
  );
}

function RouteSwitcher() {
  return (
    <div className="atlas-route-switcher" aria-label="实验室页面">
      <a href="/">Motion Lab</a>
      <a data-active="true" href="/style-atlas">
        Style Atlas
      </a>
    </div>
  );
}

function StyleSymbol({ type }: { type: string }) {
  if (type === "bento") {
    return (
      <div className="symbol-bento">
        <span />
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (type === "skeuomorphic") {
    return (
      <div className="symbol-dial">
        <span />
        <i>72</i>
      </div>
    );
  }

  if (type === "editorial") {
    return (
      <div className="symbol-editorial">
        <strong>Aa</strong>
        <span>ISSUE 04</span>
      </div>
    );
  }

  return (
    <div className="symbol-default">
      <span>24</span>
      <i />
    </div>
  );
}

function SpecimenCard({
  term,
  neutral = false,
}: {
  term: StyleTerm;
  neutral?: boolean;
}) {
  return (
    <article
      className={`atlas-specimen-card ${neutral ? "is-neutral" : `specimen-${term.specimen}`}`}
    >
      <div className="specimen-card-top">
        <span>{neutral ? "BASELINE" : term.name.toUpperCase()}</span>
        <span>LIVE</span>
      </div>
      <StyleSymbol type={neutral ? "neutral" : term.specimen} />
      <h3>
        {term.specimen === "editorial"
          ? "The shape of an idea."
          : term.specimen === "bento"
            ? "Workspace overview"
            : "Focus surface"}
      </h3>
      <p>
        {neutral
          ? "A functional component with no deliberate visual language."
          : term.definition}
      </p>
      <button type="button">{neutral ? "Open" : "Explore style"}</button>
    </article>
  );
}

function TermSection({ term, index }: { term: StyleTerm; index: number }) {
  return (
    <section className="term-section" id={term.id}>
      <header className="term-heading">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <div>
          <small>{term.category.toUpperCase()} SYSTEM</small>
          <h2>{term.name}</h2>
          <strong>{term.chinese}</strong>
        </div>
        <p>{term.definition}</p>
      </header>

      <div className="specimen-comparison">
        <div className="specimen-column">
          <span className="specimen-label">NEUTRAL</span>
          <div className="specimen-canvas neutral-canvas">
            <SpecimenCard neutral term={term} />
          </div>
        </div>
        <div className="specimen-column">
          <span className="specimen-label">STYLED</span>
          <div className={`specimen-canvas canvas-${term.specimen}`}>
            <SpecimenCard term={term} />
          </div>
        </div>
      </div>

      <div className="term-guidance">
        <div className="recipe-list">
          <span>VISUAL RECIPE</span>
          <div>
            {term.recipe.map((item) => (
              <small key={item}>{item}</small>
            ))}
          </div>
        </div>
        <div>
          <span>USE WHEN</span>
          <p>{term.useWhen}</p>
        </div>
        <div>
          <span>AVOID WHEN</span>
          <p>{term.avoidWhen}</p>
        </div>
      </div>
    </section>
  );
}

function ParameterSlider({
  definition,
  value,
  onChange,
}: {
  definition: SliderDefinition;
  value: number;
  onChange: (key: keyof StyleParameters, value: number) => void;
}) {
  const progress =
    ((value - definition.min) / (definition.max - definition.min)) * 100;

  return (
    <label className="parameter-slider">
      <span>
        <strong>{definition.label}</strong>
        <output>
          {value}
          {definition.unit}
        </output>
      </span>
      <input
        aria-valuetext={`${value}${definition.unit}`}
        max={definition.max}
        min={definition.min}
        onChange={(event) =>
          onChange(definition.key, Number(event.target.value))
        }
        style={{ "--range-progress": `${progress}%` } as CSSProperties}
        type="range"
        value={value}
      />
      <i>
        <span>
          {definition.min}
          {definition.unit}
        </span>
        <span>
          {definition.max}
          {definition.unit}
        </span>
      </i>
    </label>
  );
}

function previewVariables(preset: StylePreset, values: StyleParameters) {
  return {
    "--play-bg": preset.palette.background,
    "--play-surface": preset.palette.surface,
    "--play-text": preset.palette.text,
    "--play-accent": preset.palette.accent,
    "--play-secondary": preset.palette.secondary,
    "--play-radius": `${values.radius}px`,
    "--play-opacity": `${values.opacity}%`,
    "--play-border": `${values.borderWidth}px`,
    "--play-shadow": `${values.shadowDepth}px`,
    "--play-saturation": `${values.saturation}%`,
    "--play-contrast": `${values.contrast}%`,
    "--play-blur": `${values.blur}px`,
    "--play-highlight": values.highlight / 100,
    "--play-highlight-pct": `${values.highlight}%`,
    "--play-highlight-soft": values.highlight * 0.0072,
    "--play-direction": `${values.direction}deg`,
    "--play-inset": `${values.inset}px`,
    "--play-inset-neg": `${values.inset * -1}px`,
    "--play-inset-blur": `${values.inset * 2}px`,
    "--play-inflation": `${values.inflation}px`,
    "--play-inflation-neg": `${values.inflation * -1}px`,
    "--play-inflation-soft-neg": `${values.inflation * -0.55}px`,
    "--play-inflation-soft": `${values.inflation * 0.45}px`,
    "--play-inflation-blur": `${values.inflation * 1.3}px`,
    "--play-inflation-light-blur": `${values.inflation * 1.2}px`,
    "--play-hard-offset": `${values.hardOffset}px`,
    "--play-glow-spread": `${values.glowSpread}%`,
    "--play-noise": values.noise / 100,
    "--play-type-scale": values.typeScale / 100,
    "--play-font-size": `${39 * (values.typeScale / 100)}px`,
    "--play-radius-soft": `${values.radius * 0.65}px`,
    "--play-shadow-neg": `${values.shadowDepth * -0.7}px`,
    "--play-shadow-pos": `${values.shadowDepth * 0.7}px`,
    "--play-shadow-wide": `${values.shadowDepth * 1.8}px`,
    "--play-shadow-wider": `${values.shadowDepth * 2.8}px`,
    "--play-shadow-widest": `${values.shadowDepth * 3}px`,
    "--play-shadow-aurora": `${values.shadowDepth * 2.6}px`,
  } as CSSProperties;
}

function LiveStyleCard({
  preset,
  values,
}: {
  preset: StylePreset;
  values: StyleParameters;
}) {
  return (
    <article
      className="live-style-card"
      data-family={preset.family}
      style={previewVariables(preset, values)}
    >
      <div className="live-card-glow" />
      <div className="live-card-visual">
        <span>24</span>
        <i />
      </div>
      <div className="live-card-meta">
        <span>LIVE STYLE</span>
        <span>{preset.name}</span>
      </div>
      <h3>Design the feeling, not just the surface.</h3>
      <p>
        Tune the material, depth, contrast, and shape. The generated code follows
        every decision.
      </p>
      <button type="button">
        Open experiment <span>↗</span>
      </button>
    </article>
  );
}

function CodePanel({
  componentCode,
  cssCode,
  activeTab,
  setActiveTab,
}: {
  componentCode: string;
  cssCode: string;
  activeTab: "component" | "css";
  setActiveTab: (tab: "component" | "css") => void;
}) {
  return (
    <div className="atlas-code-panel">
      <div className="code-tabs" role="tablist" aria-label="生成代码">
        <button
          aria-selected={activeTab === "component"}
          data-active={activeTab === "component"}
          onClick={() => setActiveTab("component")}
          role="tab"
          type="button"
        >
          Component
        </button>
        <button
          aria-selected={activeTab === "css"}
          data-active={activeTab === "css"}
          onClick={() => setActiveTab("css")}
          role="tab"
          type="button"
        >
          CSS
        </button>
      </div>
      <pre>
        <code>{activeTab === "component" ? componentCode : cssCode}</code>
      </pre>
    </div>
  );
}

function StylePlayground() {
  const [presetId, setPresetId] = useState(stylePresets[0].id);
  const selectedPreset =
    stylePresets.find((preset) => preset.id === presetId) ?? stylePresets[0];
  const [values, setValues] = useState<StyleParameters>(
    selectedPreset.parameters,
  );
  const [customized, setCustomized] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [codeTab, setCodeTab] = useState<"component" | "css">("component");
  const [copyStatus, setCopyStatus] = useState<
    "idle" | "component" | "css" | "failed"
  >("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sliders = [
    ...universalSliders,
    ...(conditionalSliders[selectedPreset.family] ?? []),
  ];
  const componentCode = useMemo(
    () => generateComponentCode(selectedPreset),
    [selectedPreset],
  );
  const cssCode = useMemo(
    () => generateCssCode(selectedPreset, values),
    [selectedPreset, values],
  );

  function selectPreset(preset: StylePreset) {
    setPresetId(preset.id);
    setValues(preset.parameters);
    setCustomized(false);
    setCopyStatus("idle");
  }

  function updateValue(key: keyof StyleParameters, value: number) {
    setValues((current) => ({ ...current, [key]: value }));
    setCustomized(true);
  }

  function resetPreset() {
    setValues(selectedPreset.parameters);
    setCustomized(false);
  }

  async function copy(kind: "component" | "css") {
    const value = kind === "component" ? componentCode : cssCode;
    if (copyTimer.current) clearTimeout(copyTimer.current);

    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(kind);
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 1500);
    } catch {
      setCodeTab(kind);
      setCopyStatus("failed");
    }
  }

  return (
    <section className="style-playground" id="playground">
      <header className="playground-heading">
        <div>
          <span>LIVE EDITOR</span>
          <h2>Style Playground</h2>
        </div>
        <p>
          选择模板，再用 Range Slider 调整参数。预览、React 组件和 CSS 会保持同步。
        </p>
      </header>

      <div className="preset-strip" aria-label="样式模板">
        {stylePresets.map((preset, index) => (
          <button
            data-active={preset.id === selectedPreset.id}
            key={preset.id}
            onClick={() => selectPreset(preset)}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{preset.name}</strong>
            <small>{preset.family}</small>
          </button>
        ))}
      </div>

      <div className="playground-workspace">
        <div className="preview-pane">
          <div className="preview-toolbar">
            <div>
              <span>{selectedPreset.name}</span>
              {customized && <strong>Customized</strong>}
            </div>
            <div className="device-switcher">
              <button
                data-active={device === "desktop"}
                onClick={() => setDevice("desktop")}
                type="button"
              >
                Desktop
              </button>
              <button
                data-active={device === "mobile"}
                onClick={() => setDevice("mobile")}
                type="button"
              >
                Mobile
              </button>
            </div>
          </div>
          <div
            className="live-preview-frame"
            data-device={device}
            style={{ "--preview-bg": selectedPreset.palette.background } as CSSProperties}
          >
            <LiveStyleCard preset={selectedPreset} values={values} />
          </div>
        </div>

        <aside className="parameter-pane">
          <div className="parameter-heading">
            <div>
              <span>PARAMETERS</span>
              <strong>{sliders.length} controls</strong>
            </div>
            <button onClick={resetPreset} type="button">
              Reset preset ↻
            </button>
          </div>
          <div className="slider-list">
            {sliders.map((definition) => (
              <ParameterSlider
                definition={definition}
                key={definition.key}
                onChange={updateValue}
                value={values[definition.key]}
              />
            ))}
          </div>
          {selectedPreset.family === "neumorphism" && (
            <div className="contrast-warning">
              <span>!</span>
              Soft UI often creates weak boundaries. Keep text and focus contrast
              above the material effect.
            </div>
          )}
        </aside>
      </div>

      <div className="copy-toolbar">
        <div>
          <span>EXPORT CURRENT STYLE</span>
          <p aria-live="polite">
            {copyStatus === "component"
              ? "React component copied."
              : copyStatus === "css"
                ? "CSS copied."
                : copyStatus === "failed"
                  ? "Copy failed — select the code manually."
                  : "Dependency-free component + generated CSS."}
          </p>
        </div>
        <div>
          <button onClick={() => copy("component")} type="button">
            {copyStatus === "component" ? "Copied" : "Copy component"}
          </button>
          <button onClick={() => copy("css")} type="button">
            {copyStatus === "css" ? "Copied" : "Copy CSS"}
          </button>
        </div>
      </div>

      <CodePanel
        activeTab={codeTab}
        componentCode={componentCode}
        cssCode={cssCode}
        setActiveTab={setCodeTab}
      />
    </section>
  );
}

const comparisonStyles = [
  { id: "neutral", name: "Neutral", wins: "Utility first", cost: "No visual identity" },
  { id: "glass", name: "Glass", wins: "Floating layers", cost: "Background-dependent contrast" },
  { id: "neumorphism", name: "Soft UI", wins: "Tactile controls", cost: "Weak boundaries" },
  { id: "clay", name: "Clay", wins: "Friendly moments", cost: "Low information density" },
  { id: "brutal", name: "Neo-brutal", wins: "Expressive identity", cost: "High visual volume" },
  { id: "editorial", name: "Editorial", wins: "Story and hierarchy", cost: "Needs generous space" },
] as const;

function ComparisonStudio() {
  const [active, setActive] =
    useState<(typeof comparisonStyles)[number]["id"]>("neutral");
  const selected = comparisonStyles.find((item) => item.id === active)!;

  return (
    <section className="comparison-studio">
      <header>
        <span>SAME COMPONENT · SIX DIRECTIONS</span>
        <h2>Comparison Studio</h2>
        <p>切换必须瞬时完成。比较样式时，动效本身只会干扰判断。</p>
      </header>
      <div className="studio-tabs" role="tablist" aria-label="样式方向">
        {comparisonStyles.map((item) => (
          <button
            aria-selected={active === item.id}
            data-active={active === item.id}
            key={item.id}
            onClick={() => setActive(item.id)}
            role="tab"
            type="button"
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="studio-stage">
        <article className="studio-card" data-family={active}>
          <div className="studio-visual">24</div>
          <span>INTERFACE STUDY</span>
          <h3>Build a point of view.</h3>
          <p>The same structure can communicate a radically different product personality.</p>
          <button type="button">Open project</button>
        </article>
      </div>
      <div className="studio-tradeoffs">
        <div>
          <span>WHEN IT WINS</span>
          <strong>{selected.wins}</strong>
        </div>
        <div>
          <span>ITS COST</span>
          <strong>{selected.cost}</strong>
        </div>
      </div>
    </section>
  );
}

function AtlasHero() {
  return (
    <header className="atlas-hero" id="atlas-top">
      <div className="atlas-hero-grid" />
      <div className="atlas-kicker">
        <span />
        NAMED STYLES · EDITABLE RECIPES
      </div>
      <h1>
        VISUAL
        <span>STYLE</span>
        ATLAS
      </h1>
      <p>
        把“我想要那种玻璃感”变成准确的专业术语、真实组件和可复制的 CSS。
        先选一种视觉语言，再调整它的材料、深度、形状和对比。
      </p>
      <a href="#playground">
        Open playground <span>↓</span>
      </a>
      <div className="atlas-status-strip">
        <div><strong>10</strong><span>NAMED STYLES</span></div>
        <div><strong>08</strong><span>LIVE PRESETS</span></div>
        <div><strong>15</strong><span>EDITABLE PARAMS</span></div>
        <div><strong>02</strong><span>COPY OUTPUTS</span></div>
      </div>
    </header>
  );
}

function AtlasIndex({
  filter,
  setFilter,
}: {
  filter: "all" | StyleCategory;
  setFilter: (filter: "all" | StyleCategory) => void;
}) {
  const visible =
    filter === "all"
      ? styleTerms
      : styleTerms.filter((term) => term.category === filter);

  return (
    <section className="atlas-index">
      <div className="category-filter">
        {categories.map((category) => (
          <button
            data-active={filter === category.id}
            key={category.id}
            onClick={() => setFilter(category.id)}
            type="button"
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="term-index-grid">
        {visible.map((term, index) => (
          <a href={`#${term.id}`} key={term.id}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{term.name}</strong>
            <small>{term.chinese}</small>
          </a>
        ))}
      </div>
    </section>
  );
}

function AtlasFooter() {
  return (
    <footer className="atlas-footer">
      <SiteMark />
      <div>
        <span>NEXT LAB</span>
        <h2>Now make it move.</h2>
      </div>
      <a href="/">
        Return to Kinetic UI Lab <span>→</span>
      </a>
    </footer>
  );
}

export function StyleAtlas() {
  const [filter, setFilter] = useState<"all" | StyleCategory>("all");

  return (
    <div className="style-atlas-page">
      <div className="atlas-topbar">
        <SiteMark />
        <RouteSwitcher />
        <a className="atlas-play-link" href="#playground">
          Style Playground ↓
        </a>
      </div>
      <AtlasHero />
      <main>
        <AtlasIndex filter={filter} setFilter={setFilter} />
        <div className="term-sections">
          {styleTerms.map((term, index) => (
            <TermSection index={index} key={term.id} term={term} />
          ))}
        </div>
        <StylePlayground />
        <ComparisonStudio />
      </main>
      <AtlasFooter />
    </div>
  );
}
