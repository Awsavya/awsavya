import type { Metadata } from "next";
import { BarLink } from "@/components/chrome/Bar";
import { CloseRow } from "@/components/chrome/CloseRow";
import { DeliverLink } from "@/components/chrome/DeliverLink";
import { Page } from "@/components/chrome/Page";
import { Section } from "@/components/chrome/Section";
import GiantHero from "@/components/home/GiantHero";
import TakeOn from "@/components/home/TakeOn";
import VYTeaser from "@/components/home/VYTeaser";
import Lineup from "@/components/work/Lineup";
import { pageMetadata } from "@/lib/meta";
import { cta, home, kankotri, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

// Tells search engines the site's name is AWSAVYA (home page only, as Google's site-name docs ask).
const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}#website`,
  name: site.name,
  alternateName: site.alternateName,
  url: site.url,
  description: site.description,
  publisher: { "@id": `${site.url}#organization` },
};

// Home (§4.1): the giant pixel logo, the statement under it, what we take on (Ink), the Lineup, V × Y, the close row.
// The H1 and lede are server-rendered and never animate, so the LCP is never held back by the hero's JS.
export default function Home() {
  return (
    <Page id="home">
      <Section ground="paper" id="top" labelledBy="home-h1" className="home-hero">
        <GiantHero />
        <div className="grid7 home-hero__head">
          <h1 id="home-h1" className="t-statement t-statement--strong home-hero__h1" tabIndex={-1}>
            {/* One sentence per line from 640px up; the space keeps the accessible name whole. */}
            <span className="home-hero__line">{home.h1Lines[0]}</span> <span className="home-hero__line">{home.h1Lines[1]}</span>
          </h1>
          <p className="t-body home-hero__lede">{home.lede}</p>
          {/* The page's one primary action, in the first screen, and the proof one step away. */}
          <div className="home-hero__act">
            <BarLink href={cta.href}>{cta.label}</BarLink>
            {/* The kankotri reels send people to the home page, so the way on is in its first screen. */}
            <BarLink href="/kankotri" tone="line">{kankotri.homeLink}</BarLink>
            <DeliverLink href="/work" className="bar-link t-label">{home.buildsLink}</DeliverLink>
          </div>
        </div>
      </Section>
      {/* What we do, then the builds that prove it: a visitor checks "can they do my kind of thing" first. */}
      <TakeOn />
      <Lineup />
      <VYTeaser />
      <CloseRow ground="paper" />
      {/* Last, so the first Section stays the page's first child. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
    </Page>
  );
}
