import { keypost } from "@/lib/site";
import { DeviceFrame } from "@/components/work/DeviceFrame";
import { states } from "@/components/work/sample-data";
import { vars } from "@/components/work/vars";
import { kp, kpChecks } from "./sample-data";

/** The sample picture, drawn in code: a croissant on a plate. Flat colours, no photo. */
function Croissant() {
  return (
    <svg className="kp-poster__art" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="200" fill="#E7D6BB" />
      <rect y="132" width="400" height="68" fill="#C39364" />
      <ellipse cx="200" cy="150" rx="118" ry="20" fill="#F7F2EA" />
      <g>
        <ellipse cx="132" cy="134" rx="20" ry="11" transform="rotate(-38 132 134)" fill="#B8702C" />
        <ellipse cx="268" cy="134" rx="20" ry="11" transform="rotate(38 268 134)" fill="#B8702C" />
        <ellipse cx="162" cy="122" rx="28" ry="22" transform="rotate(-24 162 122)" fill="#C98034" />
        <ellipse cx="238" cy="122" rx="28" ry="22" transform="rotate(24 238 122)" fill="#C98034" />
        <ellipse cx="200" cy="114" rx="34" ry="30" fill="#D9923F" />
        <ellipse cx="160" cy="114" rx="13" ry="6" transform="rotate(-24 160 114)" fill="#EBAE5E" />
        <ellipse cx="240" cy="114" rx="13" ry="6" transform="rotate(24 240 114)" fill="#EBAE5E" />
        <ellipse cx="198" cy="98" rx="17" ry="7" fill="#F0BA6B" />
      </g>
    </svg>
  );
}

/**
 * The one button each step asks for: black, with a ring that breathes. data-for names the step it belongs to.
 * busy (Publish while it sends): aria-disabled, so focus stays on it, and a bar fills behind the label.
 * Under it hangs the tutorial tag, "Click here" (or "Tap here") and what the press does: part of the button, so a
 * press on the tag counts, but hidden from screen readers, which hear the button's name and the page's hint.
 */
function Go({ step, onPress, wide, busy, children }: {
  step: number; onPress: () => void; wide?: boolean; busy?: boolean; children: string;
}) {
  return (
    <button type="button" className={wide ? "kp-btn kp-btn--go kp-btn--full" : "kp-btn kp-btn--go"} data-for={step}
      aria-disabled={busy ? "true" : undefined} onClick={busy ? undefined : onPress}>
      {wide && <span className="kp-btn__fill" />}
      <span className="kp-btn__text">{children}</span>
      <span className="kp-coach" aria-hidden="true">
        <span className="kp-coach__do">
          <svg className="kp-coach__icon" viewBox="0 0 16 16"><path d="M3 1.5v11.2l3-2.9 2 4.7 2-.9-2-4.6h4.2z" /></svg>
          <span className="kp-coach__click">{kp.coach.click}</span><span className="kp-coach__tap">{kp.coach.tap}</span>
        </span>
        <span className="kp-coach__says">{kp.coach.says[step]}</span>
      </span>
    </button>
  );
}

/**
 * The poster the app draws (1080 × 1350). live: it builds up with the demo's state (grey bars and "No image yet"
 * first, the words at Make, the picture once it is made); otherwise it is the finished post, as in the feed.
 * It repeats words said elsewhere, so it is hidden from screen readers.
 */
export function Poster({ live, className }: { live?: boolean; className?: string }) {
  const written = live ? states(1, 2, 3) : undefined;
  const pictured = live ? states(2, 3) : undefined;
  return (
    <div className={["kp-poster", className].filter(Boolean).join(" ")} aria-hidden="true">
      <div className="kp-poster__in">
        <div className="kp-poster__top">
          <span className="kp-poster__label" data-on={written}>{`For ${kp.poster.audience}`}</span>
          <p className="work-swap kp-poster__head">
            {live && <span className="kp-bars" data-on={states(0)}><span /><span /></span>}
            <span data-on={written} style={live ? vars({ "--i": 1 }) : undefined}>{kp.poster.headline}</span>
          </p>
        </div>
        <div className="work-swap kp-poster__photo">
          {live && <span className="kp-poster__empty" data-on={states(0, 1)}>{kp.poster.empty}</span>}
          <span className="kp-poster__pic" data-on={pictured}><Croissant /></span>
        </div>
        <p className="work-swap kp-poster__offer">
          {live && <span className="kp-bars kp-bars--thin" data-on={states(0)}><span /><span /></span>}
          <span data-on={written} style={live ? vars({ "--i": 2 }) : undefined}>{kp.poster.offer}</span>
        </p>
        <div className="kp-poster__foot">
          <span className="kp-poster__logo">{kp.poster.logo}</span>
          <span className="kp-poster__cta">{kp.poster.cta}</span>
        </div>
      </div>
    </div>
  );
}

export type Phase = "idle" | "sending" | "posted";

/**
 * Keypost, redrawn and clickable: the step's panel on the left, the poster on the right (on a phone, the panel above
 * the poster). Renders every state; the nearest .work-state[data-state] shows one, and [data-phase="posted"] shows
 * the sent line. States follow keypost.states: 0 Type, 1 Make, 2 Check, 3 Post. The poster starts with only the brand
 * (logo and button); the words arrive at Make and the picture once "Make image with AI" is pressed.
 */
export function KeypostDevice({ go, post, phase }: { go: (step: number) => void; post: () => void; phase: Phase }) {
  const n = keypost.states.length;
  const checks = kpChecks();

  return (
    <DeviceFrame kind="browser" product={kp.app} className="work-device--keypost" label={kp.device} interactive>
      <div className="work-scr kp-app">
        <div className="kp-app__top">
          <span className="kp-app__brand">{kp.app}</span>
          <span className="work-swap kp-app__step">
            {keypost.states.map((s, i) => <span key={s.key} data-on={states(i)}>{kp.step(i + 1, n, s.label)}</span>)}
          </span>
        </div>

        <div className="kp-app__body">
          <div className="work-swap kp-app__panel">
            <div className="kp-card" data-on={states(0)}>
              <p className="kp-card__head"><span className="kp-num">01</span>{kp.idea.head}</p>
              <p className="kp-label">{kp.idea.label}</p>
              <p className="kp-field kp-field--idea">{kp.idea.value}<span className="kp-caret" /></p>
              <p className="kp-row">
                <span className="kp-btn kp-wide">{kp.idea.suggest}</span>
                <Go step={0} onPress={() => go(1)}>{kp.idea.write}</Go>
              </p>
            </div>

            <div className="kp-card" data-on={states(1)}>
              <p className="kp-card__head"><span className="kp-num">02</span>{kp.words.head}</p>
              <p className="kp-label">{kp.words.headline}</p>
              <p className="kp-field kp-wide">{kp.poster.headline}</p>
              <p className="kp-label kp-wide">{kp.words.caption}<span className="kp-count">{checks.count}</span></p>
              <p className="kp-field kp-field--caption kp-wide">{kp.caption}</p>
              <p className="kp-card__head kp-card__head--next"><span className="kp-num">03</span>{kp.image.head}</p>
              <p className="kp-row">
                <Go step={1} onPress={() => go(2)}>{kp.image.make}</Go>
                <span className="kp-btn kp-wide">{kp.image.own}</span>
              </p>
            </div>

            <div className="kp-card" data-on={states(2)}>
              <p className="kp-card__head"><span className="kp-num">04</span>{kp.preview.head}</p>
              <ul className="kp-checks">
                {checks.list.map((c, i) => (
                  <li key={c.text} className="kp-check" data-kind={c.kind} data-on={states(2)} style={vars({ "--i": i })}>
                    {c.text}<span className="kp-wide">{c.more}</span>
                  </li>
                ))}
              </ul>
              <p className="kp-row"><Go step={2} onPress={() => go(3)}>{kp.preview.next}</Go></p>
            </div>

            <div className="kp-card" data-on={states(3)}>
              <p className="kp-card__head"><span className="kp-num">05</span>{kp.publish.head}</p>
              <p className="kp-modes">
                {kp.publish.modes.map((m, i) => (
                  <span key={m} className={i === kp.publish.picked ? "kp-mode kp-mode--on" : "kp-mode kp-wide"}>{m}</span>
                ))}
              </p>
              <p className="kp-tick kp-wide">{kp.publish.aiLabel}</p>
              {phase === "posted"
                ? <span className="kp-btn kp-btn--done kp-btn--full">{kp.publish.done}</span>
                : <Go step={3} onPress={post} wide busy={phase === "sending"}>{phase === "sending" ? kp.publish.busy : kp.publish.button}</Go>}
              <p className="kp-status">{kp.publish.sent}</p>
            </div>
          </div>

          <Poster live />
        </div>
      </div>
    </DeviceFrame>
  );
}
