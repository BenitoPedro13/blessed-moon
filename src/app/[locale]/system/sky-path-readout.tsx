"use client";

import { useEffect, useState } from "react";

import { moonTarget } from "@/lib/sky/moon-phase";

type SkyPath = "gl" | "css";

const NOTES: Record<SkyPath, string> = {
  gl: "SkyCanvas is drawing: the cloud paint flows into its swirls, the lamp crosses the gold and the moon is lit by a moving terminator. 30 fps settled, every frame while the moon ticks; under reduced motion, one still frame per phase change.",
  css: "The CSS painting and the still full moon: no WebGL2, a texture or the shader failed, the context was lost, or the canvas has not drawn yet. Pixel-registered with the GL sky, so nothing shifts when it takes over.",
};

/**
 * Which ground this device got (TASK-living-sky.md): SkyGround writes
 * `data-sky` once SkyCanvas has drawn, and the two paths are meant to be
 * indistinguishable at a glance, so this reads it back with the moon's phase.
 */
export function SkyPathReadout() {
  const [state, setState] = useState<{ path: SkyPath; lit: number }>({ path: "css", lit: 1 });

  useEffect(() => {
    const check = () => {
      const path = document.querySelector<HTMLElement>("[data-sky]")?.dataset.sky === "gl" ? "gl" : "css";
      setState({ path, lit: moonTarget().lit });
    };
    check();
    const timer = window.setInterval(check, 500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-2 border border-border/60 bg-background p-3">
      <span className="block font-mono text-[10px] text-muted-foreground uppercase">Painted sky — active path</span>
      <p className="font-mono text-[13px] text-accent">
        {state.path === "gl" ? "WebGL2 (SkyCanvas)" : "CSS painting (fallback)"} · moon lit {state.lit.toFixed(2)}
      </p>
      <p className="max-w-prose text-[12px] leading-[1.6] text-muted-foreground">{NOTES[state.path]}</p>
    </div>
  );
}
