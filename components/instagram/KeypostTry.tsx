"use client";

import { useEffect, useRef, useState } from "react";
import { BarButton } from "@/components/chrome/Bar";
import { DoneStamp } from "@/components/chrome/DoneStamp";
import { useLive } from "@/components/work/runs/useLive";
import { from, states as on } from "@/components/work/sample-data";
import { motionOff } from "@/lib/motion";
import { keypost } from "@/lib/site";
import { KeypostDevice, type Phase } from "./KeypostDevice";
import { KeypostFeed } from "./KeypostFeed";
import { kp } from "./sample-data";

const N = keypost.states.length;
const SEND_MS = 720; // the Publish bar's fill, on the beat (--d-4)
const stepLine = (k: number) => `${kp.step(k + 1, N, keypost.states[k].label)}. ${keypost.states[k].line}`;

/**
 * The Keypost demo on /instagram: the visitor presses the app's black button and the next step happens. Type → Make
 * → Check → Post. Publish fills its bar ("Publishing…"), then the bakery's feed rises on a phone in front of the app
 * with the new post at the top, and the POSTED stamp lands; Start over (beside the steps, never under the phone)
 * goes back to Type. A polite live region reads each change, and focus moves to the next button to press.
 * Motion Off: no wait and no movement; the phone, the post and the stamp fade in.
 */
export function KeypostTry() {
  const root = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [live, say] = useLive("");

  useEffect(() => {
    if (!pressed.current) return;
    root.current?.querySelector<HTMLElement>(`[data-for="${phase === "posted" ? "posted" : step}"]`)?.focus({ preventScroll: true });
  }, [step, phase]);

  useEffect(() => {
    const t = timer;
    return () => window.clearTimeout(t.current);
  }, []);

  const go = (k: number) => {
    window.clearTimeout(timer.current);
    pressed.current = true;
    setPhase("idle");
    setStep(k);
    say(stepLine(k));
  };
  const post = () => {
    pressed.current = true;
    const land = () => { setPhase("posted"); say(`${kp.publish.sent} ${kp.feed.live}`); };
    if (motionOff()) { land(); return; }
    setPhase("sending");
    say(kp.publish.busy);
    timer.current = window.setTimeout(land, SEND_MS);
  };

  return (
    <div ref={root} className="grid7 kp-try work-state" data-state={step} data-phase={phase}>
      <div className="kp-try__side">
        <p className="t-statement kp-try__hint">{phase === "posted" ? keypost.tryDone : keypost.tryHint}</p>
        {phase === "posted" && (
          <div className="kp-try__again">
            <BarButton label={kp.publish.again} tone="line" data-for="posted" onClick={() => go(0)} />
          </div>
        )}
        <ol className="kp-try__steps">
          {keypost.states.map((s, i) => (
            <li key={s.key} className="kp-try__step" data-now={on(i)} data-done={from(i + 1, N)} aria-current={i === step ? "step" : undefined}>
              <h3 className="t-label work-step__label">{s.label}</h3>
              <p className="t-body work-step__line">{s.line}</p>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">{live}</p>
      </div>
      <figure className="kp-try__stage">
        <div className="work-devbox">
          <KeypostDevice go={go} post={post} phase={phase} />
          <KeypostFeed />
          <DoneStamp word={keypost.endWord} active={phase === "posted"} className="work-stamp" />
        </div>
        <figcaption className="t-small fg-2 kp-try__note">{keypost.screenNote}</figcaption>
      </figure>
    </div>
  );
}
