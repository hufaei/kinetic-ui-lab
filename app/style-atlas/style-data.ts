export type StyleCategory = "material" | "graphic" | "layout" | "texture";

export type StyleParameters = {
  radius: number;
  opacity: number;
  borderWidth: number;
  shadowDepth: number;
  saturation: number;
  contrast: number;
  blur: number;
  highlight: number;
  direction: number;
  inset: number;
  inflation: number;
  hardOffset: number;
  glowSpread: number;
  noise: number;
  typeScale: number;
};

export type StylePalette = {
  background: string;
  surface: string;
  text: string;
  accent: string;
  secondary: string;
};

export type StylePreset = {
  id: string;
  name: string;
  family: string;
  category: StyleCategory;
  description: string;
  parameters: StyleParameters;
  palette: StylePalette;
};

export type StyleTerm = {
  id: string;
  name: string;
  chinese: string;
  category: StyleCategory;
  definition: string;
  recipe: string[];
  useWhen: string;
  avoidWhen: string;
  specimen: string;
};

const defaultParameters: StyleParameters = {
  radius: 18,
  opacity: 78,
  borderWidth: 1,
  shadowDepth: 18,
  saturation: 120,
  contrast: 100,
  blur: 18,
  highlight: 48,
  direction: -45,
  inset: 8,
  inflation: 12,
  hardOffset: 8,
  glowSpread: 82,
  noise: 8,
  typeScale: 112,
};

export const styleTerms: StyleTerm[] = [
  {
    id: "glassmorphism",
    name: "Glassmorphism",
    chinese: "毛玻璃",
    category: "material",
    definition:
      "A translucent surface that separates layers through backdrop blur, a bright edge, and controlled shadow.",
    recipe: ["backdrop blur", "translucency", "bright border", "layered depth"],
    useWhen: "Floating navigation, media controls, contextual overlays.",
    avoidWhen: "Busy backgrounds make text contrast unpredictable.",
    specimen: "glass",
  },
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    chinese: "液态玻璃",
    category: "material",
    definition:
      "An expressive glass treatment with refraction-like highlights, fluid geometry, and layered color distortion.",
    recipe: ["fluid radius", "specular highlight", "refraction", "saturated blur"],
    useWhen: "Hero controls, premium media surfaces, rare focal moments.",
    avoidWhen: "Dense daily-use tools where spectacle becomes friction.",
    specimen: "liquid",
  },
  {
    id: "neumorphism",
    name: "Neumorphism / Soft UI",
    chinese: "新拟态",
    category: "material",
    definition:
      "A same-color surface appears raised or inset through paired light and dark shadows.",
    recipe: ["matched background", "dual shadow", "soft relief", "low contrast"],
    useWhen: "Tactile dials, focused control panels, small decorative groups.",
    avoidWhen: "Accessibility-critical controls or complex information hierarchy.",
    specimen: "neumorphism",
  },
  {
    id: "claymorphism",
    name: "Claymorphism",
    chinese: "黏土拟态",
    category: "material",
    definition:
      "Inflated shapes, generous radius, and thick soft shadows make components feel molded from clay.",
    recipe: ["inflated volume", "soft shadow", "solid color", "rounded geometry"],
    useWhen: "Friendly onboarding, education, playful consumer products.",
    avoidWhen: "High-density enterprise tables or austere financial tools.",
    specimen: "clay",
  },
  {
    id: "skeuomorphism",
    name: "Skeuomorphism",
    chinese: "拟物设计",
    category: "material",
    definition:
      "Digital controls borrow recognizable material and behavior from physical objects.",
    recipe: ["real-world metaphor", "material detail", "depth cues", "familiar control"],
    useWhen: "Music tools, specialist instruments, teachable interactions.",
    avoidWhen: "The metaphor constrains responsive layout or becomes decorative noise.",
    specimen: "skeuomorphic",
  },
  {
    id: "neo-brutalism",
    name: "Neo-brutalism",
    chinese: "新粗野主义",
    category: "graphic",
    definition:
      "Heavy outlines, hard offset shadows, loud color, and blunt typography expose the interface structure.",
    recipe: ["black outline", "hard shadow", "high chroma", "bold type"],
    useWhen: "Creative tools, campaigns, portfolios, expressive product moments.",
    avoidWhen: "Long-form workflows where constant visual volume creates fatigue.",
    specimen: "brutal",
  },
  {
    id: "bento-grid",
    name: "Bento Grid",
    chinese: "便当盒布局",
    category: "layout",
    definition:
      "A modular card layout uses varied spans and grouping to create hierarchy without a traditional sidebar.",
    recipe: ["modular spans", "grouping", "scale hierarchy", "compact overview"],
    useWhen: "Feature summaries, dashboards, product overviews.",
    avoidWhen: "Every card has equal importance or content changes height unpredictably.",
    specimen: "bento",
  },
  {
    id: "aurora-gradient",
    name: "Aurora / Mesh Gradient",
    chinese: "极光网格渐变",
    category: "graphic",
    definition:
      "Multiple blurred color fields blend into an atmospheric background with controlled glow and depth.",
    recipe: ["color fields", "large blur", "mesh overlap", "soft atmosphere"],
    useWhen: "Hero backgrounds, ambient identity, premium empty states.",
    avoidWhen: "Behind small text, critical data, or continuously moving content.",
    specimen: "aurora",
  },
  {
    id: "grain-texture",
    name: "Grain / Noise Texture",
    chinese: "颗粒噪点",
    category: "texture",
    definition:
      "Fine texture overlays flat color or gradients to add print, film, and material character.",
    recipe: ["fine noise", "low opacity", "texture scale", "tonal variation"],
    useWhen: "Posters, editorial surfaces, brand moments, softened gradients.",
    avoidWhen: "Tiny text, heavy compression, or already complex backgrounds.",
    specimen: "grain",
  },
  {
    id: "editorial-minimalism",
    name: "Editorial Minimalism",
    chinese: "编辑式极简",
    category: "graphic",
    definition:
      "Typography, alignment, and negative space carry the composition instead of decorative surfaces.",
    recipe: ["large type", "strict grid", "negative space", "sharp hierarchy"],
    useWhen: "Editorial products, portfolios, premium storytelling.",
    avoidWhen: "Dense utilities that cannot afford generous spacing.",
    specimen: "editorial",
  },
];

function parameters(
  values: Partial<StyleParameters>,
): StyleParameters {
  return { ...defaultParameters, ...values };
}

export const stylePresets: StylePreset[] = [
  {
    id: "frosted-glass",
    name: "Frosted Glass",
    family: "glass",
    category: "material",
    description: "A restrained translucent surface for floating interface chrome.",
    parameters: parameters({
      radius: 24,
      opacity: 56,
      blur: 24,
      highlight: 52,
      shadowDepth: 22,
      saturation: 145,
    }),
    palette: {
      background: "#111526",
      surface: "#f4f7ff",
      text: "#f8fbff",
      accent: "#c8ff38",
      secondary: "#4bb8ff",
    },
  },
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    family: "liquid",
    category: "material",
    description: "Fluid highlights and saturated refraction for a focal surface.",
    parameters: parameters({
      radius: 32,
      opacity: 42,
      blur: 30,
      highlight: 84,
      shadowDepth: 28,
      saturation: 170,
      contrast: 112,
    }),
    palette: {
      background: "#101528",
      surface: "#eef7ff",
      text: "#ffffff",
      accent: "#ff4f70",
      secondary: "#4bb8ff",
    },
  },
  {
    id: "soft-ui-raised",
    name: "Soft UI Raised",
    family: "neumorphism",
    category: "material",
    description: "Matched surfaces and paired shadows create quiet physical relief.",
    parameters: parameters({
      radius: 26,
      opacity: 100,
      borderWidth: 0,
      shadowDepth: 20,
      contrast: 92,
      direction: -45,
      inset: 10,
    }),
    palette: {
      background: "#dfe5ec",
      surface: "#dfe5ec",
      text: "#263142",
      accent: "#5b67f1",
      secondary: "#ffffff",
    },
  },
  {
    id: "clay-card",
    name: "Clay Card",
    family: "clay",
    category: "material",
    description: "Inflated geometry and soft volume for a friendly product moment.",
    parameters: parameters({
      radius: 34,
      opacity: 100,
      borderWidth: 2,
      shadowDepth: 28,
      inflation: 18,
      saturation: 135,
    }),
    palette: {
      background: "#f4dff1",
      surface: "#8f74ff",
      text: "#171329",
      accent: "#ffcf4a",
      secondary: "#ff8eb6",
    },
  },
  {
    id: "neo-brutal-card",
    name: "Neo-brutal Card",
    family: "brutal",
    category: "graphic",
    description: "Hard outline, loud color, and an unapologetic offset shadow.",
    parameters: parameters({
      radius: 2,
      opacity: 100,
      borderWidth: 4,
      shadowDepth: 0,
      hardOffset: 12,
      saturation: 150,
      contrast: 120,
    }),
    palette: {
      background: "#f4f0df",
      surface: "#c8ff38",
      text: "#090b10",
      accent: "#ff4f70",
      secondary: "#4bb8ff",
    },
  },
  {
    id: "aurora-panel",
    name: "Aurora Panel",
    family: "aurora",
    category: "graphic",
    description: "Layered color fields produce soft, premium atmosphere.",
    parameters: parameters({
      radius: 28,
      opacity: 72,
      blur: 34,
      glowSpread: 118,
      saturation: 160,
      shadowDepth: 24,
    }),
    palette: {
      background: "#080b18",
      surface: "#11172c",
      text: "#f7f7ff",
      accent: "#ff4f70",
      secondary: "#4bb8ff",
    },
  },
  {
    id: "grain-poster",
    name: "Grain Poster",
    family: "grain",
    category: "texture",
    description: "Print-like texture removes sterile digital smoothness.",
    parameters: parameters({
      radius: 0,
      opacity: 100,
      borderWidth: 2,
      shadowDepth: 10,
      noise: 18,
      saturation: 120,
      contrast: 112,
      typeScale: 126,
    }),
    palette: {
      background: "#e9dfc5",
      surface: "#e44d32",
      text: "#15130f",
      accent: "#f2d84c",
      secondary: "#27387b",
    },
  },
  {
    id: "editorial-card",
    name: "Editorial Card",
    family: "editorial",
    category: "graphic",
    description: "Type, alignment, and space replace decorative surface effects.",
    parameters: parameters({
      radius: 0,
      opacity: 100,
      borderWidth: 1,
      shadowDepth: 0,
      saturation: 80,
      contrast: 130,
      typeScale: 148,
    }),
    palette: {
      background: "#f4f1e8",
      surface: "#f4f1e8",
      text: "#111111",
      accent: "#e43f36",
      secondary: "#111111",
    },
  },
];

export function generateComponentCode(preset: StylePreset) {
  return `// ${preset.name} · generated by Visual Style Atlas
export function StyleCard() {
  return (
    <article className="style-card style-${preset.family}">
      <div className="style-card__visual" aria-hidden="true">
        <span>24</span>
      </div>
      <div className="style-card__meta">
        <span className="style-card__status">LIVE</span>
        <span>Interface study</span>
      </div>
      <h2>Design the feeling, not just the surface.</h2>
      <p>
        A focused component with a clear visual language and accessible structure.
      </p>
      <button type="button">Open experiment</button>
    </article>
  );
}`;
}

export function generateCssCode(
  preset: StylePreset,
  values: StyleParameters,
) {
  const familyRules: Record<string, string> = {
    glass: `  background: color-mix(in srgb, var(--surface) var(--opacity), transparent);
  backdrop-filter: blur(var(--blur)) saturate(var(--saturation));
  border-color: color-mix(in srgb, white var(--highlight), transparent);`,
    liquid: `  background:
    radial-gradient(circle at 18% 8%, rgba(255,255,255,var(--highlight)), transparent 34%),
    color-mix(in srgb, var(--surface) var(--opacity), transparent);
  backdrop-filter: blur(var(--blur)) saturate(var(--saturation));
  border-color: rgba(255,255,255,calc(var(--highlight) * .75));`,
    neumorphism: `  background: var(--surface);
  border-color: transparent;
  box-shadow:
    var(--shadow-neg) var(--shadow-neg) var(--shadow) var(--secondary),
    var(--shadow-pos) var(--shadow-pos) var(--shadow) rgba(87, 103, 122, .32);`,
    clay: `  background: var(--surface);
  box-shadow:
    0 var(--shadow) var(--shadow-wide) rgba(75, 43, 110, .28),
    inset 0 var(--inflation-neg) var(--inflation-blur) rgba(68, 32, 120, .2),
    inset 0 var(--inflation) var(--inflation-light-blur) rgba(255,255,255,.26);`,
    brutal: `  background: var(--surface);
  border-color: var(--text);
  box-shadow: var(--hard-offset) var(--hard-offset) 0 var(--text);`,
    aurora: `  background:
    radial-gradient(circle at 12% 8%, var(--accent), transparent var(--glow-spread)),
    radial-gradient(circle at 92% 15%, var(--secondary), transparent var(--glow-spread)),
    var(--surface);
  box-shadow: 0 var(--shadow) var(--shadow-aurora) rgba(0,0,0,.38);`,
    grain: `  background: var(--surface);
  background-image: repeating-radial-gradient(circle at 0 0, transparent 0 1px, rgba(0,0,0,var(--noise)) 1px 2px);
  background-size: 4px 4px;
  box-shadow: var(--shadow) var(--shadow) 0 var(--secondary);`,
    editorial: `  background: var(--surface);
  border-color: var(--text);
  box-shadow: none;`,
  };

  return `/* ${preset.name} · generated by Visual Style Atlas */
:root {
  --radius: ${values.radius}px;
  --opacity: ${values.opacity}%;
  --border-width: ${values.borderWidth}px;
  --shadow: ${values.shadowDepth}px;
  --shadow-neg: ${(values.shadowDepth * -0.65).toFixed(1)}px;
  --shadow-pos: ${(values.shadowDepth * 0.65).toFixed(1)}px;
  --shadow-wide: ${(values.shadowDepth * 1.8).toFixed(1)}px;
  --shadow-aurora: ${(values.shadowDepth * 2.4).toFixed(1)}px;
  --blur: ${values.blur}px;
  --saturation: ${values.saturation}%;
  --contrast: ${values.contrast}%;
  --highlight: ${(values.highlight / 100).toFixed(2)};
  --inflation: ${values.inflation}px;
  --inflation-neg: ${values.inflation * -1}px;
  --inflation-blur: ${(values.inflation * 1.3).toFixed(1)}px;
  --inflation-light-blur: ${(values.inflation * 1.2).toFixed(1)}px;
  --hard-offset: ${values.hardOffset}px;
  --glow-spread: ${values.glowSpread}%;
  --noise: ${(values.noise / 100).toFixed(2)};
  --type-scale: ${(values.typeScale / 100).toFixed(2)};
  --background: ${preset.palette.background};
  --surface: ${preset.palette.surface};
  --text: ${preset.palette.text};
  --accent: ${preset.palette.accent};
  --secondary: ${preset.palette.secondary};
}

.style-card {
  color: var(--text);
  border: var(--border-width) solid transparent;
  border-radius: var(--radius);
  filter: contrast(var(--contrast));
  overflow: hidden;
  padding: 24px;
  position: relative;
  transition: transform 180ms cubic-bezier(.23, 1, .32, 1);
${familyRules[preset.family]}
}

.style-card h2 {
  font-size: ${(2 * (values.typeScale / 100)).toFixed(2)}rem;
  letter-spacing: -0.055em;
  line-height: .98;
}

.style-card button {
  background: var(--accent);
  border: 0;
  color: var(--text);
  min-height: 44px;
  padding: 0 16px;
}

@media (hover: hover) and (pointer: fine) {
  .style-card:hover {
    transform: translateY(-3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .style-card {
    transition: opacity 140ms ease;
  }
}`;
}
