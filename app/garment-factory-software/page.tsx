import type { Metadata } from "next";
import { BarOut } from "@/components/chrome/Bar";
import { CloseRow } from "@/components/chrome/CloseRow";
import { DeliverLink } from "@/components/chrome/DeliverLink";
import { FitText } from "@/components/chrome/FitText";
import { JsonLd } from "@/components/chrome/JsonLd";
import { Page } from "@/components/chrome/Page";
import { Section } from "@/components/chrome/Section";
import { ShotPicture } from "@/components/work/ShotPicture";
import { breadcrumbList, faqPage, pageMetadata } from "@/lib/meta";
import { garment, pageMeta, projectBySlug, site, whatsappLink, work } from "@/lib/site";

const path = "/garment-factory-software";
export const metadata: Metadata = pageMetadata({ ...pageMeta.garment, path });

const har = projectBySlug("har-apparels")!;
const [board, ledger] = har.real!.shots;
const sizes = "(max-width: 1023px) 100vw, 62vw";

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: garment.name,
  description: pageMeta.garment.description,
  url: `${site.url}${path}`,
  provider: { "@id": `${site.url}#organization` },
};

// Software for a garment factory, with Har Apparels as the proof: a factory owner should see a real screen and a way to
// message us in the first screen. Ink hero (the production board) → Paper what it tracks → Silver one worker's ledger → Paper how we'd
// start → Silver questions → Paper close.
export default function GarmentFactorySoftware() {
  return (
    <Page id="garment">
      <Section ground="ink" className="gf-hero" labelledBy="gf-h1">
        <div className="grid7 gf-hero__grid">
          <p className="t-label fg-2 pg-hero__key">{garment.label}</p>
          <FitText as="h1" id="gf-h1" lines={garment.h1Lines} size="xl" tabIndex={-1} />
          <div className="gf-words">
            <p className="t-statement t-statement--strong">{garment.statement}</p>
            <p className="t-body">{garment.lede}</p>
            <div className="gf-act">
              <BarOut href={whatsappLink(garment.message)}>{garment.ask}</BarOut>
              <a href="#tracks" className="bar-link t-label">{garment.seeLink}</a>
            </div>
          </div>
          <figure className="gf-shot">
            <ShotPicture shot={board} sizes={sizes} first className="gf-shot__img" />
            <figcaption className="t-small fg-2">{garment.boardCaption}</figcaption>
          </figure>
        </div>
      </Section>

      <Section ground="paper" id="tracks" labelledBy="tracks-title">
        <div className="grid7 pg-block">
          <h2 id="tracks-title" className="t-display pg-c-title">{garment.tracksTitle}</h2>
          <ul className="pg-rows">
            {garment.tracks.map(t => (
              <li key={t.title} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{t.title}</h3>
                <p className="t-body pg-pair__v">{t.body}</p>
              </li>
            ))}
          </ul>
          <p className="t-small fg-2 pg-c-a4">{garment.tracksNote}</p>
        </div>
      </Section>

      <Section ground="silver" labelledBy="wages-title">
        <div className="grid7 gf-wages">
          <h2 id="wages-title" className="t-display pg-c-title">{garment.wagesTitle}</h2>
          <div className="gf-words">
            <p className="t-body">{garment.wages}</p>
            <p className="t-body">{garment.wagesOwn}</p>
            <p><DeliverLink href={`/work/${har.slug}`} className="bar-link t-label">{work.proofLink(har.name)}</DeliverLink></p>
          </div>
          <figure className="gf-shot">
            <ShotPicture shot={ledger} sizes={sizes} className="gf-shot__img" />
            <figcaption className="t-small fg-2">{garment.wagesCaption}</figcaption>
          </figure>
        </div>
      </Section>

      <Section ground="paper" labelledBy="start-title">
        <div className="grid7 pg-block">
          <h2 id="start-title" className="t-display pg-c-title">{garment.startTitle}</h2>
          <ol className="pg-rows">
            {garment.start.map((s, i) => (
              <li key={s.title} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{i + 1}. {s.title}</h3>
                <p className="t-body pg-pair__v">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section ground="silver" labelledBy="faq-title">
        <div className="grid7 pg-block">
          <h2 id="faq-title" className="t-display pg-c-title">{garment.faqTitle}</h2>
          <ul className="pg-rows">
            {garment.faq.map(f => (
              <li key={f.q} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{f.q}</h3>
                <p className="t-body pg-pair__v">{f.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CloseRow ground="paper" />
      <JsonLd data={service} />
      <JsonLd data={faqPage(garment.faq)} />
      <JsonLd data={breadcrumbList([{ name: garment.name, path }])} />
    </Page>
  );
}
