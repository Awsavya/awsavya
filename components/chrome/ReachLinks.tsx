import { reach, site, whatsappLink } from "@/lib/site";

/** WhatsApp and Instagram, as two plain links: in the footer, the menu and beside the brief form. */
export function ReachLinks({ className }: { className?: string }) {
  return (
    <ul className={className ? `reach ${className}` : "reach"}>
      <li>
        <a href={whatsappLink(reach.hello)} target="_blank" rel="noopener" className="bar-link t-small">
          <span className="t-label reach__key">{reach.whatsapp}</span> {site.whatsapp.display}
        </a>
      </li>
      <li>
        <a href={site.instagram.url} target="_blank" rel="noopener" className="bar-link t-small">
          <span className="t-label reach__key">{reach.instagram}</span> {site.instagram.handle}
        </a>
      </li>
    </ul>
  );
}
