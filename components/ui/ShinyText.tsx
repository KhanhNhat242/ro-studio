"use client";

/**
 * ShinyText — dải sáng lướt qua chữ (chuyển từ React Bits, bản JS + CSS, sang TypeScript).
 * Khác bản gốc: màu nhận cả CSS variable / color-mix (giải qua getComputedStyle) để dùng design token,
 * không hard-code hex. Style cắt nền theo chữ đặt inline (CLIP/ROOT/GLOW). Tắt hiệu ứng khi prefers-reduced-motion.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RGBA = [number, number, number, number];
type Easing = "linear" | "smooth" | "snappy";
type Trigger = "loop" | "hover" | "view";

const EASINGS: Record<Easing, (t: number) => number> = {
  linear: (t) => t,
  smooth: (t) => 0.5 - Math.cos(Math.PI * t) / 2,
  snappy: (t) => (t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2),
};
const TRIGGERS: Trigger[] = ["loop", "hover", "view"];
const FALLOFF = [0, 0.2, 0.4, 0.6, 0.8, 1];

/** Style cốt lõi đặt inline (không phụ thuộc stylesheet): nền chỉ hiện trong nét chữ */
const CLIP: CSSProperties = {
  backgroundRepeat: "no-repeat",
  backgroundSize: "100% 100%",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
};
const ROOT: CSSProperties = { ...CLIP, position: "relative", display: "inline-block", WebkitTextFillColor: "transparent" };
const GLOW: CSSProperties = {
  ...CLIP,
  position: "absolute",
  inset: 0,
  filter: "blur(0.14em)",
  pointerEvents: "none",
  userSelect: "none",
  WebkitTextFillColor: "transparent",
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Giải mọi màu CSS hợp lệ (kể cả var(--token), color-mix) thành RGBA qua một phần tử dò */
const parseColor = (value: string, host: Element): RGBA | null => {
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.color = value;
  host.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  const srgb = resolved.match(/^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+))?\)/);
  if (srgb) {
    return [Number(srgb[1]) * 255, Number(srgb[2]) * 255, Number(srgb[3]) * 255, srgb[4] ? Number(srgb[4]) : 1];
  }
  const parts = resolved.match(/[\d.]+/g);
  if (!parts || parts.length < 3) return null;
  return [Number(parts[0]), Number(parts[1]), Number(parts[2]), parts.length > 3 ? Number(parts[3]) : 1];
};

const blend = (from: RGBA, to: RGBA, amount: number) => {
  const channel = (a: number, b: number) =>
    Math.round(Math.pow(Math.pow(a / 255, 2.2) * (1 - amount) + Math.pow(b / 255, 2.2) * amount, 1 / 2.2) * 255);
  const alpha = from[3] * (1 - amount) + to[3] * amount;
  if (alpha <= 0) return "rgba(0, 0, 0, 0)";
  const weigh = (a: number, b: number) => (a * from[3] * (1 - amount) + b * to[3] * amount) / alpha;
  const same = from[3] === to[3];
  const r = same ? channel(from[0], to[0]) : Math.round(weigh(from[0], to[0]));
  const g = same ? channel(from[1], to[1]) : Math.round(weigh(from[1], to[1]));
  const b = same ? channel(from[2], to[2]) : Math.round(weigh(from[2], to[2]));
  return `rgba(${r}, ${g}, ${b}, ${Math.round(alpha * 1000) / 1000})`;
};

type Props = {
  text?: string;
  children?: ReactNode;
  /** Màu chữ nền — nên dùng token, vd "var(--color-brand)" */
  color?: string;
  /** Màu dải sáng */
  shineColor?: string;
  speed?: number;
  delay?: number;
  angle?: number;
  shineWidth?: number;
  softness?: number;
  bands?: number;
  glow?: number;
  direction?: "left" | "right";
  easing?: Easing;
  trigger?: Trigger;
  yoyo?: boolean;
  followPointer?: boolean;
  pauseOnHover?: boolean;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
};

export default function ShinyText({
  text,
  children,
  color = "var(--color-muted)",
  shineColor = "var(--color-surface)",
  speed = 2,
  delay = 0,
  angle = 120,
  shineWidth = 40,
  softness = 0.8,
  bands = 1,
  glow = 0,
  direction = "left",
  easing = "smooth",
  trigger = "loop",
  yoyo = false,
  followPointer = false,
  pauseOnHover = false,
  disabled = false,
  className = "",
  style,
}: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLSpanElement>(null);
  const syncRef = useRef<(() => void) | null>(null);
  const settingsRef = useRef({
    color,
    shineColor,
    speed: 2,
    delay: 0,
    angle,
    shineWidth: 40,
    softness: 0.8,
    bands: 1,
    glow: 0,
    sign: -1,
    ease: EASINGS.smooth,
    trigger: "loop" as Trigger,
    yoyo,
    followPointer,
    pauseOnHover,
    disabled,
  });
  const content = children ?? text;

  // Đồng bộ props mới nhất cho vòng rAF (chạy sau render, không đọc ref trong lúc render)
  useEffect(() => {
    settingsRef.current = {
      color,
      shineColor,
      speed: Math.max(0.1, speed),
      delay: Math.max(0, delay),
      angle,
      shineWidth: clamp(shineWidth, 2, 200),
      softness: clamp(softness, 0, 1),
      bands: clamp(Math.round(bands), 1, 3),
      glow: clamp(glow, 0, 1),
      sign: direction === "right" ? 1 : -1,
      ease: EASINGS[easing] ?? EASINGS.smooth,
      trigger: TRIGGERS.includes(trigger) ? trigger : "loop",
      yoyo,
      followPointer,
      pauseOnHover,
      disabled,
    };
    syncRef.current?.();
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const state = {
      pos: null as number | null,
      vel: 0,
      phase: "idle" as "idle" | "sweep" | "wait" | "follow",
      from: 0,
      to: 0,
      start: 0,
      duration: 1,
      resume: 0,
      flip: false,
      inside: false,
      target: 0,
      visible: true,
      seen: false,
      colors: "",
    };
    let base: RGBA | null = null;
    let shine: RGBA | null = null;
    let clear: RGBA | null = null;
    let raf = 0;
    let timer = 0;
    let last = 0;
    let alive = true;

    const extent = () => {
      const s = settingsRef.current;
      return s.shineWidth / 2 + (s.bands - 1) * s.shineWidth * 1.3 + 2;
    };
    const entry = () => (settingsRef.current.sign > 0 ? -extent() : 100 + extent());
    const exit = () => (settingsRef.current.sign > 0 ? 100 + extent() : -extent());
    const nearest = () => (state.target < 50 ? -extent() : 100 + extent());

    const gradient = (pos: number, fill: RGBA, light: RGBA) => {
      const s = settingsRef.current;
      const half = s.shineWidth / 2;
      const core = half * (1 - s.softness);
      const fade = half - core;
      const stops: [number, number][] = [];
      for (let band = 0; band < s.bands; band++) {
        const center = pos - s.sign * band * s.shineWidth * 1.3;
        const strength = 1 - band * 0.28;
        for (const side of [-1, 1]) {
          for (const f of FALLOFF) {
            stops.push([center + side * (core + fade * (1 - f)), f * f * (3 - 2 * f) * strength]);
          }
        }
      }
      stops.sort((a, b) => a[0] - b[0]);
      const list = stops.map(([at, amount]) => `${blend(fill, light, amount)} ${at.toFixed(2)}%`);
      return `linear-gradient(${s.angle}deg, ${blend(fill, light, 0)} 0%, ${list.join(", ")}, ${blend(fill, light, 0)} 100%)`;
    };

    const draw = () => {
      const s = settingsRef.current;
      const key = `${s.color}|${s.shineColor}`;
      if (key !== state.colors) {
        state.colors = key;
        base = parseColor(s.color, root);
        shine = parseColor(s.shineColor, root);
        clear = shine ? [shine[0], shine[1], shine[2], 0] : null;
      }
      if (!base || !shine || state.pos === null || s.disabled) {
        root.style.backgroundImage = `linear-gradient(${s.color}, ${s.color})`;
        if (glowRef.current) glowRef.current.style.backgroundImage = "none";
        return;
      }
      root.style.backgroundImage = gradient(state.pos, base, shine);
      if (glowRef.current && clear) {
        glowRef.current.style.backgroundImage = gradient(state.pos, clear, shine);
        glowRef.current.style.opacity = String(s.glow);
      }
    };

    const sweep = (from: number, to: number, now: number) => {
      const s = settingsRef.current;
      const span = Math.abs(exit() - entry()) || 1;
      state.phase = "sweep";
      state.from = from;
      state.to = to;
      state.start = now;
      state.duration = s.speed * 1000 * Math.max(0.15, Math.abs(to - from) / span);
    };

    const wake = () => {
      if (raf || !alive) return;
      window.clearTimeout(timer);
      timer = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const s = settingsRef.current;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (s.disabled) {
        state.pos = null;
        state.phase = "idle";
        draw();
        return;
      }
      if (s.followPointer && state.inside) {
        if (state.pos === null) state.pos = nearest();
        const stiffness = 220;
        state.vel += ((state.target - state.pos) * stiffness - state.vel * 2 * Math.sqrt(stiffness)) * dt;
        state.pos += state.vel * dt;
        state.phase = "follow";
        draw();
        raf = requestAnimationFrame(tick);
        return;
      }
      if (state.phase === "follow") {
        state.vel = 0;
        sweep(state.pos ?? nearest(), nearest(), now);
      }
      if (state.phase === "sweep") {
        if (s.pauseOnHover && state.inside) {
          state.start += dt * 1000;
          raf = requestAnimationFrame(tick);
          return;
        }
        const t = clamp((now - state.start) / state.duration, 0, 1);
        state.pos = state.from + (state.to - state.from) * s.ease(t);
        draw();
        if (t < 1) {
          raf = requestAnimationFrame(tick);
          return;
        }
        if (s.trigger !== "loop" || reduce) {
          state.phase = "idle";
          state.pos = null;
          draw();
          return;
        }
        state.phase = "wait";
        state.resume = now + s.delay * 1000;
      }
      if (state.phase === "wait") {
        if (!state.visible) return;
        if (now < state.resume) {
          window.clearTimeout(timer);
          timer = window.setTimeout(wake, state.resume - now);
          return;
        }
        if (s.yoyo) {
          state.flip = !state.flip;
          sweep(state.flip ? exit() : entry(), state.flip ? entry() : exit(), now);
        } else {
          sweep(entry(), exit(), now);
        }
        raf = requestAnimationFrame(tick);
        return;
      }
      if (state.phase === "idle" && s.trigger === "loop" && !reduce && state.visible) {
        state.flip = false;
        sweep(entry(), exit(), now);
        raf = requestAnimationFrame(tick);
      }
    };

    const locate = (event: PointerEvent) => {
      const s = settingsRef.current;
      const rect = root.getBoundingClientRect();
      const radians = (s.angle * Math.PI) / 180;
      const dx = Math.sin(radians);
      const dy = -Math.cos(radians);
      const length = Math.abs(rect.width * dx) + Math.abs(rect.height * dy) || 1;
      const along = (event.clientX - rect.left - rect.width / 2) * dx + (event.clientY - rect.top - rect.height / 2) * dy;
      return 50 + (along / length) * 100;
    };

    const onEnter = (event: PointerEvent) => {
      const s = settingsRef.current;
      state.inside = true;
      state.target = locate(event);
      if (s.disabled) return;
      if (s.followPointer) {
        if (state.pos === null) state.pos = nearest();
      } else if (s.trigger === "hover" && state.phase === "idle" && !reduce) {
        sweep(entry(), exit(), performance.now());
      }
      wake();
    };
    const onMove = (event: PointerEvent) => {
      state.target = locate(event);
      if (settingsRef.current.followPointer) wake();
    };
    const onLeave = () => {
      state.inside = false;
      wake();
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((item) => item.isIntersecting);
      state.visible = visible;
      const s = settingsRef.current;
      if (!visible) return;
      if (s.trigger === "view" && !state.seen && !reduce && !s.disabled) {
        state.seen = true;
        sweep(entry(), exit(), performance.now());
      }
      wake();
    });
    observer.observe(root);

    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);

    syncRef.current = () => {
      const s = settingsRef.current;
      if (s.disabled) {
        state.pos = null;
        state.phase = "idle";
      } else if (s.trigger !== "loop" && state.phase === "wait") {
        state.phase = "idle";
        state.pos = null;
      }
      draw();
      wake();
    };
    draw();
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      observer.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      syncRef.current = null;
    };
  }, []);

  return (
    <span
      ref={rootRef}
      className={`shiny-text${className ? ` ${className}` : ""}`}
      style={{ ...ROOT, backgroundImage: `linear-gradient(${color}, ${color})`, ...style }}
    >
      {content}
      {glow > 0 ? (
        <span ref={glowRef} className="shiny-text__glow" style={GLOW} aria-hidden="true">
          {content}
        </span>
      ) : null}
    </span>
  );
}
