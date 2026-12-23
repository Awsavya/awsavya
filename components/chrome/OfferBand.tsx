import { DeliverLink } from "./DeliverLink";

/**
 * The way in to a page of its own (Kankotri, garment software, Keypost): one ruled row, the label on the left and the name as a link.
 * Sits inside the section it follows (Home's What we take on on Ink, the Services rows on Silver), so it takes that
 * ground's colours.
 */
export function OfferBand({ label, name, href, line }: { label: string; name: string; href: string; line: string }) {
  return (
    <div className="grid7 pg-band">
      <p className="t-label fg-2 pg-band__key">{label}</p>
      <p className="pg-band__name">
        <DeliverLink href={href} className="bar-link t-display pg-band__link">{name}</DeliverLink>
      </p>
      <p className="t-body pg-band__line">{line}</p>
    </div>
  );
}

