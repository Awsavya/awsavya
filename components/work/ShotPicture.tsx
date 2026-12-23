import { getImageProps } from "next/image";
import type { Shot } from "@/lib/site";

/**
 * A real screenshot. Where a shot has a phone version (`shot.phone`: the app at a phone's width, or the part that
 * matters), phones get that one, because a whole laptop screen is too small to read there. `first` is for a picture in
 * the first screen: it loads straight away.
 */
export function ShotPicture({ shot, sizes, first = false, className }: { shot: Shot; sizes: string; first?: boolean; className: string }) {
  const { props: wide } = getImageProps({ src: shot.src, alt: shot.alt, width: shot.width, height: shot.height, sizes, ...(first ? { loading: "eager" as const, fetchPriority: "high" as const } : {}) });
  const phone = shot.phone && getImageProps({ ...shot.phone, alt: shot.alt, sizes: "100vw" }).props;
  return (
    <picture>
      {phone ? <source media="(max-width: 639px)" srcSet={phone.srcSet} sizes={phone.sizes} width={phone.width} height={phone.height} /> : null}
      <img {...wide} alt={shot.alt} className={className} />
    </picture>
  );
}
