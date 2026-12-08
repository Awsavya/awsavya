import type { Project } from "@/lib/site";
import { below, from, har, states } from "../sample-data";

/**
 * Har Apparels, redrawn: one lot on the factory's Android app, from fabric inward to labour payments.
 * Each simplified state names the screen it's entered on.
 * Renders every state; the nearest .work-state[data-state] shows one. `lot` picks the sample lot.
 */
export function HarApparelsScreen({ project, lot = 0 }: { project: Project; lot?: number }) {
  const b = har.lots[lot % har.lots.length];
  const n = project.states.length;
  const stages = har.stages.slice(0, n);

  return (
    <div className="work-scr work-har">
      <div className="work-har__head">
        <span className="work-har__key">{har.screen}</span>
        <span className="work-swap work-har__role">
          {stages.map((s, i) => <span key={s.key} data-on={states(i)}>{s.screen}</span>)}
        </span>
      </div>

      <div className="work-har__batch">
        <p className="work-har__id">{har.lotTitle(b.id)}</p>
        <p className="work-har__roll">{har.rollLine(b.roll, b.m)}</p>
      </div>

      <div className="work-har__stages">
        {stages.map((s, i) => (
          <div key={s.key} className="work-har__stage" data-now={states(i)} data-done={from(i + 1, n)}>
            <span className="work-har__bar" />
            <span className="work-har__name">{s.label}</span>
            <span className="work-har__who">{s.screen}</span>
            <span className="work-swap work-har__flag">
              <span data-on={from(i + 1, n)}>{har.flags.done}</span>
              <span data-on={states(i)}>{har.flags.now}</span>
              <span data-on={below(i)}>{har.flags.next}</span>
            </span>
          </div>
        ))}
      </div>

      <span className="work-swap work-har__act">
        {stages.map((s, i) => <span key={s.key} data-on={states(i)}>{s.act}</span>)}
      </span>
    </div>
  );
}
