import { DeliverLink } from "@/components/chrome/DeliverLink";
import { keypost } from "@/lib/site";

/**
 * The way in to /instagram: one ruled row, the label on the left and the name as a link. Sits inside the
 * section it follows (Home's What we take on on Ink, the Services rows on Silver), so it takes that ground's colours.
 */
export function KeypostBand() {
  return (
    <div className="grid7 kp-band">
      <p className="t-label fg-2 kp-band__key">{keypost.bandKey}</p>
      <p className="kp-band__name">
        <DeliverLink href="/instagram" className="bar-link t-display kp-band__link">{keypost.name}</DeliverLink>
      </p>
      <p className="t-body kp-band__line">{keypost.bandLine}</p>
    </div>
  );
}
