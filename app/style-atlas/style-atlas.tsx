"use client";

import {
  useEffect,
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
} from "./style-data";
import { sitePath } from "../site-paths";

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

const termPresetMap: Record<string, string> = {
  glassmorphism: "frosted-glass",
  "liquid-glass": "liquid-glass",
  neumorphism: "soft-ui-raised",
  claymorphism: "clay-card",
  skeuomorphism: "soft-ui-raised",
  "neo-brutalism": "neo-brutal-card",
  "bento-grid": "editorial-card",
  "aurora-gradient": "aurora-panel",
  "grain-texture": "grain-poster",
  "editorial-minimalism": "editorial-card",
};

function SiteMark() {
  return (
    <a className="atlas-mark" href={sitePath("/")} aria-label="返回 Kinetic UI Lab">
      <span>K</span>
      <span>I</span>
      <span>L</span>
    </a>
  );
}

function RouteSwitcher() {
  return (
    <div className="atlas-route-switcher" aria-label="实验室页面">
      <a href={sitePath("/")}>Motion Lab</a>
      <a data-active="true" href={sitePath("/style-atlas")}>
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

function StylePlayground({
  presetId,
  onPresetChange,
}: {
  presetId: string;
  onPresetChange: (presetId: string) => void;
}) {
  const selectedPreset =
    stylePresets.find((preset) => preset.id === presetId) ?? stylePresets[0];
  const [values, setValues] = useState<StyleParameters>(
    selectedPreset.parameters,
  );
  const [customized, setCustomized] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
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

  useEffect(() => {
    setValues(selectedPreset.parameters);
    setCustomized(false);
    setCopyStatus("idle");
  }, [selectedPreset]);

  function selectPreset(preset: StylePreset) {
    onPresetChange(preset.id);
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
          选择模板，调整材料和形状，然后直接复制当前结果。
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
          <div className="parameter-copy-actions">
            <div>
              <span>EXPORT CURRENT STYLE</span>
              <p aria-live="polite">
                {copyStatus === "component"
                  ? "React component copied."
                  : copyStatus === "css"
                    ? "CSS copied."
                    : copyStatus === "failed"
                      ? "Copy unavailable — please allow clipboard access and try again."
                      : "Ready to paste into your project."}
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
        </aside>
      </div>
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
        <p>相同结构，快速比较不同视觉性格。</p>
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
      <div className="atlas-hero-layout">
        <div className="atlas-hero-copy">
          <div className="atlas-kicker">
            <span />
            NAMED STYLES · EDITABLE RECIPES
          </div>
          <h1>
            VISUAL
            <span>STYLE</span>
          </h1>
          <p>
            把模糊的“玻璃感”“柔软感”变成准确术语、可调组件和一键可用的样式。
          </p>
          <div className="atlas-hero-actions">
            <a href="#playground">
              Open playground <span>↓</span>
            </a>
            <div className="atlas-capabilities" aria-label="Atlas capabilities">
              <span>10 styles</span>
              <span>8 presets</span>
              <span>Copy ready</span>
            </div>
          </div>
        </div>
        <div className="atlas-hero-specimens" aria-label="Representative style specimens">
          <article className="hero-specimen hero-specimen-glass">
            <span>01 · MATERIAL</span>
            <div><strong>Glass</strong><i>24</i></div>
            <small>Backdrop blur · translucent edge</small>
          </article>
          <article className="hero-specimen hero-specimen-brutal">
            <span>02 · GRAPHIC</span>
            <div><strong>Neo-brutal</strong><i>↗</i></div>
            <small>Hard shadow · loud structure</small>
          </article>
          <article className="hero-specimen hero-specimen-editorial">
            <span>03 · TYPE</span>
            <div><strong>Editorial</strong><i>Aa</i></div>
            <small>Hierarchy · rhythm · negative space</small>
          </article>
        </div>
      </div>
    </header>
  );
}

function AtlasDirectory({
  filter,
  setFilter,
  onSelect,
}: {
  filter: "all" | StyleCategory;
  setFilter: (filter: "all" | StyleCategory) => void;
  onSelect: (presetId: string) => void;
}) {
  const visible =
    filter === "all"
      ? styleTerms
      : styleTerms.filter((term) => term.category === filter);

  return (
    <section className="atlas-directory">
      <header className="directory-heading">
        <div>
          <span>STYLE DIRECTORY</span>
          <h2>Choose a visual language.</h2>
        </div>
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
      </header>
      <div className="style-directory-grid">
        {visible.map((term, index) => (
          <button
            className={`style-directory-card directory-${term.specimen}`}
            key={term.id}
            onClick={() => onSelect(termPresetMap[term.id])}
            type="button"
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <StyleSymbol type={term.specimen} />
            <strong>{term.name}</strong>
            <small>{term.chinese}</small>
            <p>{term.useWhen}</p>
            <i>Try this style ↘</i>
          </button>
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
      <a href={sitePath("/")}>
        Return to Kinetic UI Lab <span>→</span>
      </a>
    </footer>
  );
}

export function StyleAtlas() {
  const [filter, setFilter] = useState<"all" | StyleCategory>("all");
  const [presetId, setPresetId] = useState(stylePresets[0].id);

  function selectFromDirectory(nextPresetId: string) {
    setPresetId(nextPresetId);
    document.getElementById("playground")?.scrollIntoView({ block: "start" });
  }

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
        <AtlasDirectory
          filter={filter}
          onSelect={selectFromDirectory}
          setFilter={setFilter}
        />
        <StylePlayground
          onPresetChange={setPresetId}
          presetId={presetId}
        />
        <ComparisonStudio />
      </main>
      <AtlasFooter />
    </div>
  );
}
