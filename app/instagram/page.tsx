import type { Metadata } from "next";
import { BarLink } from "@/components/chrome/Bar";
import { CloseRow } from "@/components/chrome/CloseRow";
import { FitText } from "@/components/chrome/FitText";
import { JsonLd } from "@/components/chrome/JsonLd";
import { Page } from "@/components/chrome/Page";
import { Section } from "@/components/chrome/Section";
import { KeypostTry } from "@/components/instagram/KeypostTry";
import { breadcrumbList, faqPage, pageMetadata } from "@/lib/meta";
import { cta, keypost, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...pageMeta.keypost, path: "/instagram" });

// Keypost, the Instagram posting app we set up (docs/superpowers/specs/2026-12-09-instagram-autopost-page-design.md).
// Kept short on purpose: Ink hero → Silver demo (press the app's button) → Paper what we set up → Silver questions → Paper close.
export default function Keypost() {
  return (
    <Page id="keypost">
      <Section ground="ink" className="kp-hero" labelledBy="kp-h1">
        <div className="grid7 kp-hero__grid">
          <p className="t-label fg-2 kp-hero__label">{keypost.label}</p>
          <FitText as="h1" id="kp-h1" lines={keypost.name} size="xl" tabIndex={-1} className="kp-hero__name" />
          <div className="kp-hero__text">
            <p className="t-statement t-statement--strong">{keypost.statement}</p>
            <p className="t-body kp-hero__lede">{keypost.lede}</p>
            <div className="kp-hero__act">
              <BarLink href={cta.href}>{cta.label}</BarLink>
              <a href="#how" className="bar-link t-label">{keypost.howLink}</a>
            </div>
          </div>
        </div>
      </Section>

      <Section ground="silver" id="how" className="work-moves" labelledBy="how-title">
        <h2 id="how-title" className="t-display work-moves__title">{keypost.howTitle}</h2>
        <KeypostTry />
      </Section>

      <Section ground="paper" labelledBy="setup-title">
        <div className="grid7 pg-block">
          <h2 id="setup-title" className="t-display pg-c-title">{keypost.setupTitle}</h2>
          <ul className="pg-rows">
            {keypost.setup.map(s => (
              <li key={s.title} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{s.title}</h3>
                <p className="t-body pg-pair__v">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section ground="silver" labelledBy="faq-title">
        <div className="grid7 pg-block">
          <h2 id="faq-title" className="t-display pg-c-title">{keypost.faqTitle}</h2>
          <ul className="pg-rows">
            {keypost.faq.map(f => (
              <li key={f.q} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{f.q}</h3>
                <p className="t-body pg-pair__v">{f.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CloseRow ground="paper" />
      <JsonLd data={faqPage(keypost.faq)} />
      <JsonLd data={breadcrumbList([{ name: keypost.name, path: "/instagram" }])} />
    </Page>
  );
}
