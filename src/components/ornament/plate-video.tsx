"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * A short, muted loop of a live site inside a tarot window. It only plays
 * while it can be seen: on screen, its stage chapter not `inert`, the tab
 * visible, and no reduced-motion preference. Otherwise it stays paused and
 * the still plate underneath shows through (the video is transparent until
 * its first frame plays). `preload="none"`, so a card nobody reaches costs
 * nothing.
 */
export function PlateVideo({ src, className = "", style }: { src: string; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const layer = video.closest(".stage-layer");
    let onScreen = false;
    const sync = () => {
      const play = onScreen && !reduce.matches && !layer?.hasAttribute("inert") && document.visibilityState === "visible";
      if (play) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); });
    io.observe(video);
    const mo = layer ? new MutationObserver(sync) : null;
    if (layer) mo?.observe(layer, { attributes: true, attributeFilter: ["inert"] });
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mo?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={(e) => { e.currentTarget.dataset.ready = ""; }}
      className={`opacity-0 transition-opacity duration-500 data-ready:opacity-100 ${className}`}
      style={style}
    />
  );
}
