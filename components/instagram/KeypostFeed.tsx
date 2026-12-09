import { DeviceFrame } from "@/components/work/DeviceFrame";
import { Poster } from "./KeypostDevice";
import { kp } from "./sample-data";

/** Plain line icons (like, comment, share, save): generic, not Instagram's own. */
const ICONS = {
  like: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z",
  comment: "M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4a8.5 8.5 0 1 1 15.6-4.6z",
  share: "M21 3.5 3 10.5l7.2 2.6L12.8 21zM10.2 13.1 21 3.5",
  save: "M6 3.5h12v17l-6-4.4-6 4.4z",
} as const;

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/**
 * Where the post lands after Publish: the sample bakery's Instagram on a phone, redrawn plainly (no Instagram logo
 * or look), with the new post at the top of the feed. The demo's CSS keeps it hidden until [data-phase="posted"],
 * then raises the phone in front of the app and drops the post in. To assistive tech it is one image with a label.
 */
export function KeypostFeed() {
  const f = kp.feed;
  return (
    <DeviceFrame kind="android" product={f.handle} label={f.label} className="kp-phone">
      <div className="kp-feed">
        <div className="kp-feed__top">
          <span className="kp-feed__back">‹</span>
          <span className="kp-feed__bar">
            <span className="kp-feed__handle">{f.handle}</span>
            <span className="kp-feed__title">{f.title}</span>
          </span>
        </div>
        <div className="kp-feed__list">
          <div className="kp-feed__post">
            <div className="kp-feed__head">
              <span className="kp-feed__avatar">{f.initials}</span>
              <span className="kp-feed__who">{f.handle}</span>
              <span className="kp-feed__when">{f.when}</span>
            </div>
            <Poster />
            <div className="kp-feed__acts">
              <Icon d={ICONS.like} />
              <Icon d={ICONS.comment} />
              <Icon d={ICONS.share} />
              <Icon d={ICONS.save} className="kp-feed__save" />
            </div>
            <p className="kp-feed__cap"><span className="kp-feed__who">{f.handle}</span> {kp.caption}</p>
          </div>
        </div>
      </div>
    </DeviceFrame>
  );
}
