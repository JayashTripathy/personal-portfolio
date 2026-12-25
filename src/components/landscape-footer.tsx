"use client";

import { useEffect, useId, useRef } from "react";

const WIDTH = 1600;
const HEIGHT = 320;

const LINKS = [
  { label: "GitHub", href: "https://github.com/JayashTripathy" },
  { label: "X", href: "https://x.com/jayash_tripathy" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jayash-tripathy/" },
];

// Fixed seed, so the server and the browser draw the same scene.
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

type Ridge = (x: number) => number;

const farRidge: Ridge = (x) =>
  118 -
  34 * Math.sin(x / 170 + 0.6) -
  16 * Math.sin(x / 67 + 2) -
  5 * Math.sin(x / 23);
const middleRidge: Ridge = (x) =>
  172 -
  26 * Math.sin(x / 210 + 3.4) -
  12 * Math.sin(x / 83 + 1) -
  3 * Math.sin(x / 19);
const nearRidge: Ridge = (x) =>
  222 - 20 * Math.sin(x / 190 + 5.2) - 7 * Math.sin(x / 71);
const treeRidge: Ridge = (x) =>
  276 - 14 * Math.sin(x / 230 + 1.4) - 5 * Math.sin(x / 90);

function ridgePath(ridge: Ridge) {
  let path = `M0 ${HEIGHT}`;
  for (let x = 0; x <= WIDTH; x += 10) path += `L${x} ${ridge(x).toFixed(1)}`;
  return `${path}L${WIDTH} ${HEIGHT}Z`;
}

function treesPath(
  ridge: Ridge,
  seed: number,
  spacing: number,
  minHeight: number,
  maxHeight: number,
) {
  const random = createRandom(seed);
  let path = "";
  for (let x = 0; x < WIDTH; x += spacing * (0.4 + random() * 1.4)) {
    const height = minHeight + random() * (maxHeight - minHeight);
    const base = ridge(x) + 4;
    // Three stacked tiers, narrowing towards the top.
    for (const [from, to, spread] of [
      [0, 0.5, 0.24],
      [0.28, 0.76, 0.18],
      [0.55, 1, 0.12],
    ]) {
      const half = height * spread;
      const bottom = (base - height * from).toFixed(1);
      path += `M${(x - half).toFixed(1)} ${bottom}L${x.toFixed(1)} ${(base - height * to).toFixed(1)}L${(x + half).toFixed(1)} ${bottom}Z`;
    }
  }
  return path;
}

const random = createRandom(29);
const STARS = Array.from({ length: 70 }, () => ({
  x: Math.round(random() * WIDTH),
  y: Math.round(random() * 130),
  r: Number((0.5 + random() * 0.8).toFixed(2)),
  opacity: Number((0.2 + random() * 0.5).toFixed(2)),
}));

// `depth` is how far a layer rises as the footer scrolls into view.
const LAYERS = [
  { depth: 14, fill: "oklch(0.34 0.045 290)", path: ridgePath(farRidge) },
  { depth: 30, fill: "oklch(0.285 0.04 290)", path: ridgePath(middleRidge) },
  {
    depth: 52,
    fill: "oklch(0.225 0.03 290)",
    path: ridgePath(nearRidge) + treesPath(nearRidge, 7, 15, 10, 24),
    hasCamera: true,
  },
  {
    depth: 84,
    fill: "oklch(0.135 0.015 290)",
    path: ridgePath(treeRidge) + treesPath(treeRidge, 41, 20, 26, 62),
  },
];

const CAMERA_X = 985;

function CameraMast() {
  return (
    <g transform={`translate(${CAMERA_X} ${nearRidge(CAMERA_X).toFixed(1)})`}>
      <g fill="oklch(0.16 0.015 290)">
        <rect x="-1.5" y="-62" width="3" height="68" />
        <rect x="-14" y="-61" width="14" height="2.5" />
        <g transform="rotate(-12 -14 -64)">
          <rect x="-33" y="-70" width="25" height="10" rx="2" />
          <rect x="-37" y="-72" width="28" height="3" rx="1" />
        </g>
      </g>
      <circle
        cx="-29"
        cy="-61"
        r="1.8"
        fill="oklch(0.68 0.22 25)"
        className="motion-safe:animate-pulse"
      />
    </g>
  );
}

export default function LandscapeFooter() {
  const glowId = useId();
  const sceneRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = scene.getBoundingClientRect();
      const visible = (window.innerHeight - top) / height;
      const progress = reducedMotion.matches
        ? 1
        : Math.min(1, Math.max(0, visible));
      LAYERS.forEach(({ depth }, index) => {
        layerRefs.current[index]?.setAttribute(
          "transform",
          `translate(0 ${((1 - progress) * depth).toFixed(2)})`,
        );
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <footer className="relative overflow-hidden">
      <div className="max-w-3xl mx-auto border-x px-6 sm:px-8 pb-8 flex items-center justify-between text-sm text-muted-foreground">
        <span>Jayash Tripathy</span>
        <nav aria-label="Social links" className="flex gap-4">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <div
        ref={sceneRef}
        className="pointer-events-none h-[clamp(13rem,20vw,32rem)]"
      >
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="xMidYMax slice"
          className="block size-full"
        >
          <defs>
            <radialGradient id={glowId}>
              <stop offset="0" stopColor="oklch(0.7 0.12 290)" stopOpacity="0.3" />
              <stop offset="1" stopColor="oklch(0.7 0.12 290)" stopOpacity="0" />
            </radialGradient>
          </defs>
          {STARS.map((star) => (
            <circle
              key={`${star.x}-${star.y}`}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="white"
              opacity={star.opacity}
            />
          ))}
          <circle cx="640" cy="74" r="74" fill={`url(#${glowId})`} />
          <circle cx="640" cy="74" r="17" fill="oklch(0.93 0.02 290)" />
          {LAYERS.map(({ depth, fill, path, hasCamera }, index) => (
            <g
              key={depth}
              ref={(element) => {
                layerRefs.current[index] = element;
              }}
            >
              {hasCamera && <CameraMast />}
              <path d={path} fill={fill} />
            </g>
          ))}
        </svg>
      </div>
    </footer>
  );
}
