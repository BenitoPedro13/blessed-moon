"use client";

import { useEffect, useRef } from "react";

import { subscribeFrame } from "@/components/frame-loop";
import { MOON_HERO, moonTarget } from "@/lib/sky/moon-phase";
import { easeEscapement, easeMachine, FRAG, SKY_ASPECT, VERT, VORTICES } from "@/lib/sky/sky-shader";

/** Canvas resolution cap: a Retina screen gets its full 2× (at 1.5 the moon and
 * the gold read soft there); DPR 3 phones would more than double the fill for nothing. */
const MAX_DPR = 2;
/** Settled, the sky is redrawn at 30 fps; the flow is slow enough that 60 adds nothing. */
const SETTLED_MS = 1000 / 30;
/** A phase change plays as this many escapement ticks of `--tick` each (globals.css). */
const TICKS = 3;
const TICK_MS = 420;
/**
 * Where the moon is, as an offset (fractions of the viewport) from its base in
 * `--moon-*`: it rises as it waxes, so the Overture's crescent sits lower and
 * further right and the full moon at the base, the path kept in the top-right
 * quadrant where no chapter puts text (TASK-moon-bake-off.md, second pass).
 */
const RISE = { x: 0.055, y: 0.09 };
/** And it drifts: two slow, incommensurate sines (seconds, viewport fractions). */
const DRIFT = { px: 71, py: 53, x: 0.012, y: 0.01 };

function moonOffset(lit: number, seconds: number, still: boolean, w: number, h: number) {
  const down = 1 - Math.min(1, Math.max(0, (lit - MOON_HERO) / (1 - MOON_HERO)));
  let x = down * RISE.x * w;
  let y = down ** 1.3 * RISE.y * h;
  if (!still) {
    x += Math.sin((seconds / DRIFT.px) * Math.PI * 2) * DRIFT.x * w;
    y += Math.sin((seconds / DRIFT.py) * Math.PI * 2 + 1) * DRIFT.y * h;
  }
  return { x, y };
}

/** The lamp: one pass per cycle, travelling for 14% of it (as the CSS first cut did). */
const LAMPS = [
  { period: 11, delay: 2.5 },
  { period: 13, delay: 8 },
] as const;

function lampAt(seconds: number, { period, delay }: (typeof LAMPS)[number]) {
  const c = (((seconds - delay) % period) + period) % period / period;
  if (c < 0.62 || c > 0.76) return -1;
  return -0.1 + 1.25 * easeMachine((c - 0.62) / 0.14);
}

async function bitmap(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return createImageBitmap(await res.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
}

function compile(gl: WebGL2RenderingContext) {
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "link");
  return program;
}

/**
 * The living sky and the painted moon (TASK-living-sky.md,
 * TASK-moon-bake-off.md): one WebGL2 canvas over the CSS painting, faded in
 * once its textures are on the GPU. It subscribes to frame-loop.ts (writes
 * only; the moon box is measured from CSS on resize, in a read), draws at
 * 30 fps settled and every frame while the moon ticks. Under reduced motion
 * the paint stays as painted and the canvas only redraws when the phase
 * changes, which then snaps. Without WebGL2 nothing is mounted over the CSS
 * painting, which is the whole fallback.
 */
export function SkyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ground = canvas?.parentElement;
    const probe = ground?.querySelector<HTMLElement>(".sky-moon-box");
    if (!canvas || !ground || !probe) return;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ready = false;
    let disposed = false;
    let unsubscribe = () => {};

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const need = Math.max(innerWidth * dpr, innerHeight * dpr * SKY_ASPECT);
    const tier = need > 2300 ? 4096 : 2048;

    Promise.all([
      bitmap(`/art/sky/night-${tier}.avif`),
      bitmap(`/art/sky/cloud-${tier}.avif`),
      bitmap("/art/sky/masks.avif"),
      bitmap("/art/sky/moon.avif"),
    ])
      .then((images) => {
        if (disposed) return images.forEach((b) => b.close());
        const program = compile(gl);
        gl.useProgram(program);
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(program, "aPos");
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        ["uNight", "uCloud", "uMasks", "uMoon"].forEach((name, unit) => {
          const tex = gl.createTexture();
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, images[unit]);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.uniform1i(gl.getUniformLocation(program, name), unit);
          images[unit].close();
        });
        gl.uniform1f(gl.getUniformLocation(program, "uAspect"), SKY_ASPECT);
        gl.uniform4fv(
          gl.getUniformLocation(program, "uVort"),
          VORTICES.flatMap(([x, y, r, s]) => [x * SKY_ASPECT, y, r, s]),
        );
        const u = (name: string) => gl.getUniformLocation(program, name);
        const loc = { res: u("uRes"), cover: u("uCover"), time: u("uTime"), flow: u("uFlow"), glint: u("uGlint"), moon: u("uMoonBox") };

        // size and moon box, refreshed on resize (read), applied in write
        let size = { w: 0, h: 0 };
        const moonBox = { x: 0, y: 0, r: 0 };
        let measured = false;
        // the moon's phase, played toward its target in escapement ticks
        let shown = moonTarget().lit;
        let from = shown;
        let playing = { version: moonTarget().version, start: -1 };
        let lastDraw = -Infinity;
        let dirty = true;
        // the offset last written to --moon-dx/--moon-dy (the pane's window and the stars' mask follow it)
        const written = { x: NaN, y: NaN };
        const root = document.documentElement;

        ready = true;
        unsubscribe = subscribeFrame({
          read(ctx) {
            if (measured && ctx.innerWidth === size.w && ctx.innerHeight === size.h) return;
            const box = probe.getBoundingClientRect();
            moonBox.x = box.left + box.width / 2;
            moonBox.y = box.top + box.height / 2;
            moonBox.r = box.width / 2;
            size = { w: ctx.innerWidth, h: ctx.innerHeight };
            measured = false;
          },
          write(ctx) {
            if (!measured) {
              canvas.width = Math.round(size.w * dpr);
              canvas.height = Math.round(size.h * dpr);
              gl.viewport(0, 0, canvas.width, canvas.height);
              measured = true;
              dirty = true;
            }
            const still = reduce.matches;
            const target = moonTarget();
            if (target.version !== playing.version) {
              playing = { version: target.version, start: ctx.time };
              from = shown;
            }
            let ticking = false;
            if (shown !== target.lit) {
              if (still) shown = target.lit;
              else {
                // three ticks: each step lands on --ease-escapement, then a beat of rest
                const k = (ctx.time - playing.start) / TICK_MS;
                const step = Math.min(TICKS, Math.floor(k));
                const within = step >= TICKS ? 0 : easeEscapement(Math.min(1, (k - step) / 0.62));
                const progress = Math.min(1, (step + within) / TICKS);
                shown = progress >= 1 ? target.lit : from + (target.lit - from) * progress;
                ticking = true;
              }
              dirty = true;
            }
            if (still ? !dirty : !ticking && ctx.time - lastDraw < SETTLED_MS) return;
            lastDraw = ctx.time;
            dirty = false;

            const W = canvas.width;
            const H = canvas.height;
            // `cover`, anchored to the bottom, exactly as the CSS painting
            const scale = Math.max(W / SKY_ASPECT, H);
            const cw = scale * SKY_ASPECT;
            gl.uniform2f(loc.res, W, H);
            gl.uniform4f(loc.cover, (W - cw) / 2, H - scale, cw, scale);
            const seconds = ctx.time / 1000;
            gl.uniform1f(loc.time, still ? 0 : seconds);
            gl.uniform1f(loc.flow, still ? 0 : 1);
            gl.uniform2f(loc.glint, still ? -1 : lampAt(seconds, LAMPS[0]), still ? -1 : lampAt(seconds, LAMPS[1]));
            const off = moonOffset(shown, seconds, still, size.w, size.h);
            if (!(Math.abs(off.x - written.x) < 0.5 && Math.abs(off.y - written.y) < 0.5)) {
              written.x = off.x;
              written.y = off.y;
              root.style.setProperty("--moon-dx", `${off.x.toFixed(1)}px`);
              root.style.setProperty("--moon-dy", `${off.y.toFixed(1)}px`);
            }
            gl.uniform4f(loc.moon, (moonBox.x + off.x) * dpr, (moonBox.y + off.y) * dpr, moonBox.r * dpr, shown);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (ground.dataset.sky !== "gl") ground.dataset.sky = "gl";
          },
        });
      })
      .catch((error) => {
        console.warn("[sky]", error);
        // a texture failed or the shader didn't compile: the CSS painting stays
        ground.dataset.sky = "css";
      });

    const lost = (e: Event) => {
      e.preventDefault();
      unsubscribe();
      ground.dataset.sky = "css";
      document.documentElement.style.removeProperty("--moon-dx");
      document.documentElement.style.removeProperty("--moon-dy");
    };
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      disposed = true;
      unsubscribe();
      canvas.removeEventListener("webglcontextlost", lost);
      if (ready) gl.getExtension("WEBGL_lose_context")?.loseContext();
      ground.dataset.sky = "css";
      document.documentElement.style.removeProperty("--moon-dx");
      document.documentElement.style.removeProperty("--moon-dy");
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="sky-canvas absolute inset-0 size-full" />;
}
