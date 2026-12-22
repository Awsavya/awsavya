"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionOff } from "@/lib/motion";
import { kankotri, type KankotriDesign } from "@/lib/site";

/**
 * One kankotri design: a silent looping clip that plays only while it is on screen, over its own still. It follows the
 * site's Motion toggle (off: the still, until Play is pressed), and Play / Pause overrides it for this clip. If the
 * browser refuses to autoplay (a phone in low power mode), the still stays and the button says Play.
 */
export function Clip({ design, first }: { design: KankotriDesign; first?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const off = useMotionOff();
  const [choice, setChoice] = useState<boolean | null>(null);
  const on = choice ?? !off;

  useEffect(() => {
    const v = ref.current;
    if (!v || !on) return;
    v.muted = true; // React does not write `muted` into the server's HTML, and only a muted video may autoplay
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { v.pause(); return; }
      v.play().catch((err: DOMException) => { if (err.name === "NotAllowedError") setChoice(false); });
    }, { threshold: .2 });
    io.observe(v);
    return () => { io.disconnect(); v.pause(); };
  }, [on]);

  return (
    <div className={first ? "kk-clip kk-clip--first" : "kk-clip"}>
      <video ref={ref} className="kk-clip__video" width={720} height={1280} poster={`/kankotri/${design.slug}.webp`}
        src={`/kankotri/${design.slug}.mp4`} preload="none" muted loop playsInline aria-label={design.alt} />
      <button type="button" className="t-label kk-clip__btn" aria-label={`${on ? kankotri.pause : kankotri.play}: ${design.name}`} onClick={() => setChoice(!on)}>
        {on ? kankotri.pause : kankotri.play}
      </button>
    </div>
  );
}
