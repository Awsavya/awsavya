"use client";

import { useId, useState } from "react";
import { footer } from "@/lib/site";
import { setThemeChoice, useThemeChoice, type ThemeChoice } from "@/lib/theme";

const CHOICES: readonly ThemeChoice[] = ["auto", "light", "dark"];

/** Theme: Auto | Light | Dark. Native radios like the Motion toggle (same styles); Auto follows the device. Footer and menu stay in sync.
 *  A change that turns the screen spreads from the option picked (lib/theme.ts). */
export function ThemeToggle({ className }: { className?: string }) {
  const choice = useThemeChoice();
  const name = useId();
  const [note, setNote] = useState("");
  const t = footer.theme;
  return (
    <fieldset className={className ? `mtog ${className}` : "mtog"}>
      <legend className="t-label mtog__legend">{t.legend}</legend>
      <div className="mtog__opts">
        {CHOICES.map(v => (
          <label key={v} className="mtog__opt">
            <input className="mtog__input" type="radio" name={name} value={v} checked={choice === v}
              onChange={e => { setThemeChoice(v, e.currentTarget.closest("label")); setNote(t.notes[v]); }} />
            <span className="mtog__face">{t[v]}</span>
          </label>
        ))}
      </div>
      <p className="t-small fg-2 mtog__note" aria-live="polite">{note}</p>
    </fieldset>
  );
}
