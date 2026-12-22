import type { Metadata } from "next";
import { BarOut } from "@/components/chrome/Bar";
import { FitText } from "@/components/chrome/FitText";
import { JsonLd } from "@/components/chrome/JsonLd";
import { Page } from "@/components/chrome/Page";
import { Section } from "@/components/chrome/Section";
import { Clip } from "@/components/kankotri/Clip";
import { breadcrumbList, faqPage, pageMetadata } from "@/lib/meta";
import { kankotri, pageMeta, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  ...pageMeta.kankotri, path: "/kankotri",
  image: { url: "/kankotri/share.jpg", width: 1200, height: 630, alt: "Five video kankotri designs side by side" },
});

const [lead, ...others] = kankotri.designs;

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Video kankotri",
  description: pageMeta.kankotri.description,
  url: `${site.url}/kankotri`,
  provider: { "@id": `${site.url}#organization` },
  offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: kankotri.priceFrom, priceCurrency: "INR" } },
};

// Video kankotris, ordered on WhatsApp. Most visitors arrive from a reel, on a phone: the price and the WhatsApp button
// are in the first screen. Ink hero (one design) → Silver designs → Paper what you get → Silver how to order →
// Paper questions → Ink close with the same button.
export default function Kankotri() {
  return (
    <Page id="kankotri">
      <Section ground="ink" className="kk-hero" labelledBy="kk-h1">
        <div className="grid7 kk-hero__grid">
          <div className="kk-hero__text">
            <p className="t-label fg-2">{kankotri.label}</p>
            <FitText as="h1" id="kk-h1" lines={kankotri.name} size="xl" tabIndex={-1} />
            <p className="t-statement t-statement--strong">
              {kankotri.statement}
              <span lang="gu" className="kk-hero__gu">{kankotri.gujarati}</span>
            </p>
            <p className="t-body kk-hero__lede">{kankotri.lede}</p>
            <p className="t-display kk-hero__price">{kankotri.price}</p>
            <div className="kk-act">
              <BarOut href={whatsappLink(kankotri.message)}>{kankotri.order}</BarOut>
              <a href="#designs" className="bar-link t-label">{kankotri.designsLink}</a>
            </div>
            <p className="t-small fg-2">{site.whatsapp.display}</p>
          </div>
          <figure className="kk-hero__clip">
            <Clip design={lead} first />
            <figcaption className="t-small fg-2 kk-hero__cap">{lead.name}</figcaption>
          </figure>
        </div>
      </Section>

      <Section ground="silver" id="designs" labelledBy="designs-title">
        <div className="grid7 pg-block">
          <h2 id="designs-title" className="t-display pg-c-title">{kankotri.designsTitle}</h2>
          <ul className="kk-designs">
            {others.map(d => (
              <li key={d.slug} className="kk-design">
                <Clip design={d} />
                <h3 className="t-statement t-statement--strong kk-design__name">{d.name}</h3>
                {d.tag && <p className="t-label kk-design__tag">{d.tag}</p>}
                <p className="t-small fg-2">{d.line}</p>
                <a className="bar-link t-label kk-design__order" href={whatsappLink(kankotri.messageFor(d.name))} target="_blank" rel="noopener"
                  aria-label={`${kankotri.orderThis}: ${d.name}, on WhatsApp`}>{kankotri.orderThis}</a>
              </li>
            ))}
          </ul>
          <p className="t-small fg-2 pg-c-a4">{kankotri.designsNote}</p>
        </div>
      </Section>

      <Section ground="paper" labelledBy="get-title">
        <div className="grid7 pg-block">
          <h2 id="get-title" className="t-display pg-c-title">{kankotri.getTitle}</h2>
          <ul className="pg-rows">
            {kankotri.get.map(g => (
              <li key={g.title} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{g.title}</h3>
                <p className="t-body pg-pair__v">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section ground="silver" labelledBy="how-title">
        <div className="grid7 pg-block">
          <h2 id="how-title" className="t-display pg-c-title">{kankotri.howTitle}</h2>
          <ol className="pg-rows">
            {kankotri.how.map((h, i) => (
              <li key={h.title} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{i + 1}. {h.title}</h3>
                <p className="t-body pg-pair__v">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section ground="paper" labelledBy="faq-title">
        <div className="grid7 pg-block">
          <h2 id="faq-title" className="t-display pg-c-title">{kankotri.faqTitle}</h2>
          <ul className="pg-rows">
            {kankotri.faq.map(f => (
              <li key={f.q} className="grid7 pg-rows__row pg-pair">
                <h3 className="t-statement t-statement--strong pg-pair__k">{f.q}</h3>
                <p className="t-body pg-pair__v">{f.a}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section ground="silver" className="close" labelledBy="kk-close-title">
        <div className="grid7 close__grid">
          <h2 id="kk-close-title" className="t-display close__title">{kankotri.closeTitle}</h2>
          <p className="t-body close__body">{kankotri.closeBody} {kankotri.price}.</p>
          <div className="close__actions">
            <BarOut href={whatsappLink(kankotri.message)}>{kankotri.order}</BarOut>
            <a href={site.instagram.url} target="_blank" rel="noopener" className="bar-link t-label">Instagram {site.instagram.handle}</a>
          </div>
        </div>
      </Section>
      <JsonLd data={service} />
      <JsonLd data={faqPage(kankotri.faq)} />
      <JsonLd data={breadcrumbList([{ name: "Video kankotri", path: "/kankotri" }])} />
    </Page>
  );
}
